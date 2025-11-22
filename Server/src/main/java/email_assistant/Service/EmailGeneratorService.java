package email_assistant.Service;

import javax.management.RuntimeErrorException;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import email_assistant.DTOs.EmailRequest;

@Service
public class EmailGeneratorService {

    private final WebClient webClient;
    private final String apiKey;

    public EmailGeneratorService(WebClient.Builder webClientBuilder,
                                @Value("${gemini.api.url}") String baseUrl,
                                @Value ("${gemini.api.key}") String geminiApiKey)

    {
        this.apiKey = geminiApiKey;
        this.webClient = webClientBuilder.baseUrl(baseUrl)
        .build();
    }
    public String generateEmailResponse(EmailRequest request) {
        String prompt = buildPrompt(request);        //this is the format to sent prompt to google server throung  google gemini api
        String requestBody = String.format("""    
                {
                  "contents": [
                   {
                   "parts": [
                    {
                       "text": "%s"
                    }
                          ]
                       }
                      ]
                     }
                """, prompt);

                //SENDING REQUEST TO THE GOOGLE SERVER
                String response = webClient.post()
                        .uri(uriBuilder -> uriBuilder 
                                          .path("/v1beta/models/gemini-2.0-flash:generateContent")
                                          .build())
                                    .header("Content-Type", "application/json")
                                    .header("X-goog-api-key", apiKey)
                                    .bodyValue(requestBody)
                                    .retrieve()
                                    .bodyToMono(String.class)
                                    .block();
            return extractText(response);

    }
       // extracting the answer from prompt
    private String extractText(String response) {
        try {
             ObjectMapper objectMapper = new ObjectMapper();
        JsonNode root = objectMapper.readTree(response);
               return root.path("candidates")
                    .get(0)
                    .path("content")
                    .path("parts")
                    .get(0)
                    .path("text")
                    .asText();
        } catch (JsonProcessingException e) {
           throw new RuntimeException(e);
        }
       

    }
    private String buildPrompt(EmailRequest request) {
        StringBuilder prompt = new StringBuilder();
        prompt.append("Generate a professional email reply for the following email:");
        if (request.getTone() != null && !request.getTone().isEmpty()) {
            prompt.append("Use a ").append(request.getTone()).append(" tone");
        }
        prompt.append("Original Email: \n").append(request.getEmailContent());
        return prompt.toString();
    }

}
