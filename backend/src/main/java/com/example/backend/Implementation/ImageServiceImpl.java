package com.example.backend.Implementation;

import com.example.backend.service.ImageService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.util.List;
import java.util.UUID;

@Service
public class ImageServiceImpl implements ImageService {

    private final String bucketName;

    private final S3Client s3Client;

    public ImageServiceImpl(@Value("${app.s3.bucket}") String bucketName, S3Client s3Client) {
        this.bucketName = bucketName;
        this.s3Client = s3Client;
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
    return newFileName;
}catch (Exception e){
    throw new RuntimeException("Failed to upload image");
}

    }

    @Override
    public List<String> allFiles() {
        return List.of();
    }

    @Override
    public String preSignedUrl() {
        return "";
    }


}
