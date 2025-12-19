package org.example.Configurations;

import jakarta.annotation.PostConstruct;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.index.Index;

@Configuration
public class MongoTTLConfig {

    private final MongoTemplate mongoTemplate;

    public MongoTTLConfig(MongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }

    @PostConstruct
    public void initIndexes() {
        mongoTemplate.indexOps("logsDeAcesso")
                .ensureIndex(new Index()
                        .on("dtAcao", Sort.Direction.ASC)
                        .expire(259200)); // 3 dias
    }
}
