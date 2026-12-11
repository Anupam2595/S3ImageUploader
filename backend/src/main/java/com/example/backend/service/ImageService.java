package com.example.backend.service;


import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface ImageService {


    String uploadImage(MultipartFile file);

    List<String> allFiles();

    String preSignedUrl(String fileName);


}
