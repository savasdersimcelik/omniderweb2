export const PKCE_SNIPPETS = [
  {
    id: "python",
    label: "Python",
    language: "python",
    code: `import base64
import hashlib
import secrets

verifier = secrets.token_urlsafe(32)
digest = hashlib.sha256(verifier.encode("ascii")).digest()
challenge = base64.urlsafe_b64encode(digest).decode("ascii").rstrip("=")
method = "S256"

print(verifier)
print(challenge)
print(method)`,
  },
  {
    id: "typescript",
    label: "TypeScript",
    language: "typescript",
    code: `function base64Url(bytes: Uint8Array) {
  const text = btoa(String.fromCharCode(...bytes));
  return text.replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/g, "");
}

const bytes = crypto.getRandomValues(new Uint8Array(32));
const verifier = base64Url(bytes);
const digest = new Uint8Array(
  await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)),
);
const challenge = base64Url(digest);
const method = "S256";

console.log(verifier);
console.log(challenge);
console.log(method);`,
  },
  {
    id: "go",
    label: "Go",
    language: "go",
    code: `package main

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
)

func main() {
	bytes := make([]byte, 32)
	if _, err := rand.Read(bytes); err != nil {
		panic(err)
	}
	verifier := base64.RawURLEncoding.EncodeToString(bytes)
	sum := sha256.Sum256([]byte(verifier))
	challenge := base64.RawURLEncoding.EncodeToString(sum[:])
	method := "S256"
	fmt.Println(verifier)
	fmt.Println(challenge)
	fmt.Println(method)
}`,
  },
  {
    id: "java",
    label: "Java",
    language: "java",
    code: `import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;

public class Pkce {
    public static void main(String[] args) throws Exception {
        byte[] bytes = new byte[32];
        SecureRandom.getInstanceStrong().nextBytes(bytes);
        String verifier = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
        byte[] digest = MessageDigest.getInstance("SHA-256")
            .digest(verifier.getBytes(StandardCharsets.US_ASCII));
        String challenge = Base64.getUrlEncoder().withoutPadding().encodeToString(digest);
        String method = "S256";
        System.out.println(verifier);
        System.out.println(challenge);
        System.out.println(method);
    }
}`,
  },
  {
    id: "csharp",
    label: "C#",
    language: "csharp",
    code: `using System.Security.Cryptography;
using System.Text;

static string Base64Url(byte[] bytes) =>
    Convert.ToBase64String(bytes).TrimEnd('=').Replace('+', '-').Replace('/', '_');

var bytes = RandomNumberGenerator.GetBytes(32);
var verifier = Base64Url(bytes);
var digest = SHA256.HashData(Encoding.ASCII.GetBytes(verifier));
var challenge = Base64Url(digest);
var method = "S256";

Console.WriteLine(verifier);
Console.WriteLine(challenge);
Console.WriteLine(method);`,
  },
  {
    id: "ruby",
    label: "Ruby",
    language: "ruby",
    code: `require "base64"
require "digest"
require "securerandom"

verifier = Base64.urlsafe_encode64(SecureRandom.random_bytes(32), padding: false)
digest = Digest::SHA256.digest(verifier)
challenge = Base64.urlsafe_encode64(digest, padding: false)
method = "S256"

puts verifier
puts challenge
puts method`,
  },
  {
    id: "php",
    label: "PHP",
    language: "php",
    code: `<?php

$verifier = rtrim(strtr(base64_encode(random_bytes(32)), '+/', '-_'), '=');
$digest = hash('sha256', $verifier, true);
$challenge = rtrim(strtr(base64_encode($digest), '+/', '-_'), '=');
$method = 'S256';

echo $verifier, PHP_EOL;
echo $challenge, PHP_EOL;
echo $method, PHP_EOL;`,
  },
  {
    id: "rust",
    label: "Rust",
    language: "rust",
    code: `use base64::engine::general_purpose::URL_SAFE_NO_PAD;
use base64::Engine;
use rand::RngCore;
use sha2::{Digest, Sha256};

fn main() {
    let mut bytes = [0u8; 32];
    rand::rngs::OsRng.fill_bytes(&mut bytes);
    let verifier = URL_SAFE_NO_PAD.encode(bytes);
    let digest = Sha256::digest(verifier.as_bytes());
    let challenge = URL_SAFE_NO_PAD.encode(digest);
    let method = "S256";
    println!("{verifier}");
    println!("{challenge}");
    println!("{method}");
}`,
  },
];
