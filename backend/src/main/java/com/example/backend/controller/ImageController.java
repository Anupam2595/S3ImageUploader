package com.example.backend.controller;


import com.example.backend.service.ImageService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/img")
public class ImageController {

    private final ImageService imageService;

    public ImageController(ImageService imageService) {
        this.imageService = imageService;
    }

    @PostMapping("/upload")
    public ResponseEntity<String> uploadImage(@RequestParam("image") MultipartFile file){
        return ResponseEntity.ok(imageService.uploadImage(file));
    }

    @GetMapping("/listImages")
    public ResponseEntity<String> listImages(){
        return ResponseEntity.ok("Image Listed");
    }
}
