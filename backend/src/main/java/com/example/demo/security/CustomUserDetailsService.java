package com.example.demo.security;

import com.example.demo.model.SystemUser;
import com.example.demo.repository.SystemUserRepository;
import java.util.Collections;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {
   private final SystemUserRepository userRepository;

   public CustomUserDetailsService(SystemUserRepository userRepository) {
      this.userRepository = userRepository;
   }

   public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
      SystemUser user = (SystemUser)this.userRepository.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException("User not found"));
      return new User(user.getEmail(), user.getPassword(), Collections.singletonList(new SimpleGrantedAuthority(user.getRole())));
   }
}
