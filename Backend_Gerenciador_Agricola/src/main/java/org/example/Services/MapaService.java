package org.example.Services;

import org.example.Models.Insumos;
import org.example.Models.Mapa;
import org.example.Repositories.MapaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.net.URLDecoder;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class MapaService {
    @Autowired
    MapaRepository mapaRepository;

    @Autowired
    private FirebaseService firebaseService;

    @Transactional
    public Mapa save(Mapa mapa, MultipartFile file) throws IOException {

        String nomeFormatado = mapa.getNome().toLowerCase();
        Mapa mapaExistente = mapaRepository.findByNomeIgnoreCase(nomeFormatado);

        if (mapaExistente != null && !mapaExistente.getId().equals(mapa.getId())) {
            throw new IllegalArgumentException("Já existe um mapa cadastrado com este nome.");
        }

        String fileName = firebaseService.uploadFile(file);
        String downloadUrl = firebaseService.generateDownloadUrl(fileName).toString();
        mapa.setNomeArquivo(fileName); // Crie um novo campo no seu model Mapa
        mapa.setUrlArquivoMapa(downloadUrl);
        mapa.setDtCriacao(LocalDateTime.now());

        mapaRepository.save(mapa);
        return mapa;
    }

    @Transactional
    public Mapa update(String id, Mapa mapaAtualizado, MultipartFile file) throws IOException {
        // 1. Encontra o mapa existente no banco de dados
        Mapa mapaExistente = mapaRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Mapa não encontrado com o ID: " + id));

        // 2. Atualiza os dados do mapa (ex: nome)
        mapaExistente.setNome(mapaAtualizado.getNome());
        mapaExistente.setTipo(mapaAtualizado.getTipo());
        mapaExistente.setStatus(mapaAtualizado.getStatus());
        mapaExistente.setIdSecao(mapaAtualizado.getIdSecao());
        mapaExistente.setDescricao(mapaAtualizado.getDescricao());
        mapaExistente.setIdResponsavel(mapaAtualizado.getIdResponsavel());
        mapaExistente.setNome(mapaAtualizado.getNome());
        mapaExistente.setDtUltimaModificacao(LocalDateTime.now());

        // ... (outros campos que podem ser atualizados)

        // 3. Verifica se um novo arquivo foi enviado para substituição
        if (file != null && !file.isEmpty()) {
            // 3.1. Se existe um arquivo antigo, delete-o
            String nomeArquivoAntigo = mapaExistente.getNomeArquivo();
            if (nomeArquivoAntigo != null && !nomeArquivoAntigo.isEmpty()) {
                firebaseService.deleteFile(nomeArquivoAntigo);
            }

            // 3.2. Faz o upload do novo arquivo
            String novoNomeArquivo = firebaseService.uploadFile(file);
            String novaUrl = firebaseService.generateDownloadUrl(novoNomeArquivo).toString();

            // 3.3. Atualiza os campos do arquivo no objeto existente
            mapaExistente.setNomeArquivo(novoNomeArquivo);
            mapaExistente.setUrlArquivoMapa(novaUrl);
        }

        // 4. Salva o mapa com os dados atualizados
        return mapaRepository.save(mapaExistente);
    }

    public List<Mapa> findAll(){
        return mapaRepository.findAll();
    }

    public Optional<Mapa> findById(String id){
        return mapaRepository.findById(id);
    }

    @Transactional // Garante que a operação seja atômica
    public void deleteById(String id) {Mapa mapa = mapaRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Mapa não encontrado com o ID: " + id));

        // VERIFIQUE AQUI: Certifique-se de que mapa.getNomeArquivo() contém apenas o nome do arquivo, e não a URL.
        String fileName = mapa.getNomeArquivo();

        // Verifique se o nome do arquivo é válido antes de chamar o serviço.
        if (fileName != null && !fileName.isEmpty()) {
            firebaseService.deleteFile(fileName);
        } else {
            System.err.println("Nome do arquivo não encontrado no mapa com ID: " + id);
        }

        mapaRepository.delete(mapa);
    }

    public String getDownloadUrl(String id) {
        // Encontra o mapa pelo ID
        Mapa mapa = mapaRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Mapa não encontrado com o ID: " + id));

        String fileName = mapa.getNomeArquivo();

        if (fileName == null || fileName.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Nome do arquivo não encontrado para o mapa com ID: " + id);
        }

        String newDownloadUrl = firebaseService.generateDownloadUrl(fileName).toString();

        // Retorna a URL de download que já está salva no banco de dados
        return newDownloadUrl;
    }

}
