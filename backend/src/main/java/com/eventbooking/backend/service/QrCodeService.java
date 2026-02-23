package com.eventbooking.backend.service;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.qrcode.QRCodeWriter;
import com.google.zxing.common.BitMatrix;

import java.util.Base64;

public class QrCodeService {

    public static String generateQrBase64(String text) {
        try {
            QRCodeWriter writer = new QRCodeWriter();
            BitMatrix matrix = writer.encode(text, BarcodeFormat.QR_CODE, 200, 200);

            int width = matrix.getWidth();
            int height = matrix.getHeight();
            byte[] image = new byte[width * height];

            for (int y = 0; y < height; y++) {
                for (int x = 0; x < width; x++) {
                    image[y * width + x] = (byte) (matrix.get(x, y) ? 0 : 1);
                }
            }

            return Base64.getEncoder().encodeToString(image);

        } catch (Exception e) {
            throw new RuntimeException("QR generation failed");
        }
    }
}
