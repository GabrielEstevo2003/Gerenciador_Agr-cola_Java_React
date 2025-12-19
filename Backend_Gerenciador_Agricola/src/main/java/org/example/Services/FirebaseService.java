package org.example.Services;

import com.google.cloud.storage.Blob;

import com.google.cloud.storage.Bucket;
import com.google.firebase.FirebaseApp;
import com.google.firebase.cloud.StorageClient;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.URL;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

@Service
public class FirebaseService {

    private final Bucket firebaseBucket;

    @Autowired
    public FirebaseService(FirebaseApp firebaseApp) {
        this.firebaseBucket = StorageClient.getInstance(firebaseApp).bucket();
    }
    public String uploadFile(MultipartFile file) throws IOException {
        String uniqueFileName = "mapas/" + UUID.randomUUID() + "-" + file.getOriginalFilename();
        firebaseBucket.create(uniqueFileName, file.getBytes(), file.getContentType());

        return uniqueFileName;
    }

    public URL generateDownloadUrl(String fileName){
        Blob blob = firebaseBucket.get(fileName);
        if( blob == null){
            return null;
        }

        return blob.signUrl(10, TimeUnit.MINUTES);
    }

    public void deleteFile(String fileName) {
        try {
            // Obtenha o Blob (arquivo) do bucket
            Blob blob = this.firebaseBucket.get(fileName);

            // Verifique se o blob existe antes de tentar deletá-lo
            if (blob != null) {
                boolean deleted = blob.delete();
                if (deleted) {
                    System.out.println("Arquivo " + fileName + " deletado com sucesso.");
                } else {
                    System.err.println("Arquivo " + fileName + " não pôde ser deletado.");
                }
            } else {
                System.err.println("Arquivo " + fileName + " não foi encontrado no storage.");
            }

        } catch (Exception e) {
            System.err.println("Erro ao deletar arquivo: " + e.getMessage());
        }
    }
}
