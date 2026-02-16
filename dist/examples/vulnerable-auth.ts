/**
 * Vibe-Guardian 테스트 파일 #2: 취약한 인증 코드
 * 인증 관련 보안 취약점들을 포함합니다.
 */

import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import crypto from 'crypto';

// 🚨 CRITICAL: 하드코딩된 JWT 시크릿
const JWT_SECRET = 'my-super-secret-jwt-key-12345';  // 탐지 대상
const API_SECRET = 'sk-live-abcdefghijklmnop';  // 탐지 대상

interface User {
  id: string;
  email: string;
  password: string;
  role: string;
}

// 🚨 WARNING: 약한 비밀번호 해싱 (솔트 없음)
export function hashPassword(password: string): string {
  // 탐지 대상: 솔트 없이 해싱
  return crypto.createHash('md5').update(password).digest('hex');
}

// 🚨 CRITICAL: 타이밍 공격에 취약한 비교
export function verifyPassword(inputPassword: string, storedPassword: string): boolean {
  // 탐지 대상: 일반 문자열 비교 (타이밍 공격 가능)
  return inputPassword === storedPassword;
}

// 🚨 WARNING: 약한 JWT 설정
export function generateToken(user: User): string {
  // 탐지 대상: 긴 만료 시간, 약한 알고리즘
  return jwt.sign(
    { userId: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: '30d', algorithm: 'HS256' }  // 탐지 대상: 30일 만료
  );
}

// 🚨 CRITICAL: 인증 체크 없음
export function getUserFromToken(token: string): any {
  try {
    // 탐지 대상: 토큰 검증 없이 디코딩만 수행
    return jwt.decode(token);
  } catch (error) {
    return null;
  }
}

// 🚨 WARNING: 세션 고정 공격 가능
export function createSession(userId: string): string {
  // 탐지 대상: 예측 가능한 세션 ID
  const sessionId = `session_${userId}_${Date.now()}`;
  return sessionId;
}

// 🚨 CRITICAL: 비밀번호 재설정 취약점
export function generateResetToken(email: string): string {
  // 탐지 대상: 예측 가능한 리셋 토큰
  const token = email.split('').reverse().join('') + Date.now();
  return Buffer.from(token).toString('base64');
}

// 🚨 WARNING: 로그인 시도 제한 없음
const loginAttempts: Record<string, number> = {};

export function checkLoginAttempt(email: string): boolean {
  // 탐지 대상: 무제한 로그인 시도 가능
  return true;
}

// 🚨 CRITICAL: 권한 체크 없음
export function deleteUser(userId: string, requesterId: string): void {
  // 탐지 대상: 요청자가 본인인지 확인하지 않음
  console.log(`Deleting user ${userId}`);
  // DB 삭제 로직...
}

// 🚨 WARNING: 민감 정보 로깅
export function logAuthEvent(email: string, password: string, success: boolean): void {
  // 탐지 대상: 비밀번호를 로그에 기록
  console.log(`[AUTH] Email: ${email}, Password: ${password}, Success: ${success}`);
}

// 🚨 CRITICAL: 안전하지 않은 비밀번호 저장
export function storePassword(userId: string, password: string): void {
  // 탐지 대상: 평문 비밀번호 저장
  const userData = {
    id: userId,
    password: password  // 평문 저장
  };
  // DB 저장 로직...
}

// 🚨 WARNING: HTTPS 없이 쿠키 설정
export function setAuthCookie(res: any, token: string): void {
  // 탐지 대상: secure 플래그 없음
  res.cookie('auth_token', token, {
    httpOnly: false,  // 탐지 대상: httpOnly false
    secure: false,    // 탐지 대상: secure false
    sameSite: 'none'  // 탐지 대상: sameSite none
  });
}

// 🚨 INFO: 2FA 미구현
export function verify2FA(userId: string, code: string): boolean {
  // 탐지 대상: 2FA 미구현
  return true;
}

export { JWT_SECRET, API_SECRET };
