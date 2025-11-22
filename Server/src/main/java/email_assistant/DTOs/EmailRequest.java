package email_assistant.DTOs;

import lombok.Data;

@Data
public class EmailRequest {
    private String emailContent;
    private String tone;
}
