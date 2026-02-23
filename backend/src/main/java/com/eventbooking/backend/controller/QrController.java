package com.eventbooking.backend.controller;

import com.eventbooking.backend.dto.QrScanRequest;
import com.eventbooking.backend.service.QrValidationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/qr")
@CrossOrigin
public class QrController {

    private final QrValidationService qrValidationService;

    public QrController(QrValidationService qrValidationService) {
        this.qrValidationService = qrValidationService;
    }

    // 🛡️ ENTRY SCAN (ADMIN / SECURITY STAFF)
    @PostMapping("/validate")
    public ResponseEntity<String> validateQr(@RequestBody QrScanRequest request) {

        String result = qrValidationService.validateQr(request.getQrText());

        return ResponseEntity.ok(result);
    }
}
