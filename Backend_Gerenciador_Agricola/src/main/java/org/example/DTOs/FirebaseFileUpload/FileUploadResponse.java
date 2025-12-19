package org.example.DTOs.FirebaseFileUpload;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class FileUploadResponse {
    private String downloadURL;
    private String filename;

    public FileUploadResponse(String downloadURL, String filename) {
        this.downloadURL = downloadURL;
        this.filename = filename;
    }
}
