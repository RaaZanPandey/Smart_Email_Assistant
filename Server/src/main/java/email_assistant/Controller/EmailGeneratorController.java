package email_assistant.Controller;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import email_assistant.DTOs.EmailRequest;
import email_assistant.Service.EmailGeneratorService;
import lombok.AllArgsConstructor;

@CrossOrigin(origins = "*")
@Controller
@RestController
@AllArgsConstructor
@RequestMapping("/api/email")
public class EmailGeneratorController {
 
 private final EmailGeneratorService emailGeneratorService;

@PostMapping("/generate")
public ResponseEntity<String> generateEmail(@RequestBody EmailRequest request){
    try {
  
    String respond = emailGeneratorService.generateEmailResponse(request);
    return ResponseEntity.ok(respond); 
    } catch (Exception e) {
      System.out.print(e);
    }
    return null;
}
}
