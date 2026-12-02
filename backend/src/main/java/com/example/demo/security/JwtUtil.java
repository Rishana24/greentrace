package com.example.demo.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import java.security.Key;
import java.util.Date;
import java.util.function.Function;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

@Component
public class JwtUtil {

   @Value("${jwt.secret}")
   private String secret;

   private long expiration = 86400000L;

   public JwtUtil() {
   }

   private Key getSigningKey() {
      byte[] keyBytes = Decoders.BASE64.decode(this.secret);
      return Keys.hmacShaKeyFor(keyBytes);
   }

   public String generateToken(UserDetails userDetails, Long orgId) {
      return Jwts.builder()
            .setSubject(userDetails.getUsername())
            .claim("orgId", orgId)
            .setIssuedAt(new Date())
            .setExpiration(new Date(System.currentTimeMillis() + this.expiration))
            .signWith(this.getSigningKey(), SignatureAlgorithm.HS256)
            .compact();
   }

   public String extractUsername(String token) {
      return this.extractClaim(token, Claims::getSubject);
   }

   public Long extractOrgId(String token) {
      return this.extractAllClaims(token).get("orgId", Long.class);
   }

   public Date extractExpiration(String token) {
      return this.extractClaim(token, Claims::getExpiration);
   }

   public <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
      Claims claims = this.extractAllClaims(token);
      return claimsResolver.apply(claims);
   }

   private Claims extractAllClaims(String token) {
      return Jwts.parserBuilder()
            .setSigningKey(this.getSigningKey())
            .build()
            .parseClaimsJws(token)
            .getBody();
   }

   private Boolean isTokenExpired(String token) {
      return this.extractExpiration(token).before(new Date());
   }

   public Boolean validateToken(String token, UserDetails userDetails) {
      String username = this.extractUsername(token);
      return username.equals(userDetails.getUsername()) && !this.isTokenExpired(token);
   }
}
