package com.example.backend.Implementation;

import com.example.backend.service.ImageService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.GetObjectRequest;
import software.amazon.awssdk.services.s3.model.ListObjectsV2Request;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.services.s3.model.S3Object;
import software.amazon.awssdk.services.s3.presigner.S3Presigner;
import software.amazon.awssdk.services.s3.presigner.model.GetObjectPresignRequest;
import software.amazon.awssdk.services.s3.presigner.model.PresignedGetObjectRequest;

import java.time.Duration;
import java.util.Date;
import java.util.List;
import java.util.UUID;

@Service
public class ImageServiceImpl implements ImageService {

    private final String bucketName;

    private final S3Client s3Client;

    private final S3Presigner s3Presigner;

    public ImageServiceImpl(@Value("${app.s3.bucket}") String bucketName, S3Client s3Client, S3Presigner s3Presigner) {
        this.bucketName = bucketName;
        this.s3Client = s3Client;
        this.s3Presigner = s3Presigner;
    }


    @Override
    public String uploadImage(MultipartFile file) {


        if (file==null) {
            throw new NullPointerException("file is null");
        }

        String fileName = file.getOriginalFilename();
        String newFileName = UUID.randomUUID().toString() + fileName.substring(fileName.lastIndexOf("."));


        PutObjectRequest putObjectRequest = PutObjectRequest.builder()
                .bucket(bucketName)
                .key(newFileName)
                .contentType(file.getContentType())
                .build();
try {
    s3Client.putObject(
            putObjectRequest,
            RequestBody.fromInputStream(
                    file.getInputStream(), file.getSize()
            )
    );
    return preSignedUrl(newFileName);
}catch (Exception e){
    throw new RuntimeException("Failed to upload image");
}

    }

    @Override
    public List<String> allFiles() {
        ListObjectsV2Request listObjectsV2Request=
                ListObjectsV2Request.builder()
                .bucket(bucketName)
                .build();

        return s3Client.listObjectsV2Paginator(listObjectsV2Request)
                .contents()
                .stream()
                .map(S3Object::key)
                .map(this::preSignedUrl)
                .toList();
    }

    @Override
    public String preSignedUrl(String fileName) {

        GetObjectRequest getObjectRequest = GetObjectRequest.builder()
                .bucket(bucketName)
                .key(fileName)
                .build();

        GetObjectPresignRequest getObjectPresignRequest= GetObjectPresignRequest.builder()
                .getObjectRequest(getObjectRequest)
                .signatureDuration(Duration.ofHours(3))
                .build();

        PresignedGetObjectRequest presignedGetObjectRequest
                = s3Presigner.presignGetObject(getObjectPresignRequest);

        return presignedGetObjectRequest.url().toString();
    }


}
