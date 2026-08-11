# 실습 기록 01 — VPC & EC2 (2026-08-11 세션)

> 강의: [lectures/01-vpc-ec2.md](../lectures/01-vpc-ec2.md)
> 목표: 빈 계정에서 시작해 인터넷에서 접속 가능한 Node 서버까지

## 사전 준비 (세션 전 자습으로 완료)

- [x] AWS 계정 + Root MFA
- [x] 작업용 IAM 사용자(egiwon, AdministratorAccess) + MFA + 콘솔 로그인
- [x] Zero-Spend Budget 알림
- 배운 것: IAM Identity Center를 켜려다 멈춤 — Organizations 생성 시 프리 플랜 크레딧 즉시 소멸
  경고 확인. 개인 실습은 IAM 사용자로 결정. (권장사항 ≠ 내 상황: 비용·규모 트레이드오프)
- 배운 것: IAM 사용자 = 신원 / 권한(정책) / 로그인 수단 3요소가 각각 별개. 사용자만 만들면 껍데기.

## 큰 그림 (내 언어로)

1. VPC = 나만의 사설 네트워크 땅 (10.1.0.0/16)
2. Subnet = 땅의 구획 (10.1.1.0/24)
3. Internet Gateway = 인터넷으로 통하는 문
4. Route table = 길 안내판 — 0.0.0.0/0 → IGW = "이 서브넷은 인터넷과 통한다" = public
5. EC2 = 그 방에 서버 (tiger)
6. Security Group = 문지기 — 여는 포트만 통과

→ 네트워크(땅·문·길) 먼저, 서버는 그다음, 접근은 명시적 허용.

## 실습 체크리스트

- [ ] VPC(jungle) 생성 — 10.1.0.0/16
- [ ] Subnet(public-a-1) — 10.1.1.0/24, AZ: ap-northeast-2a
- [ ] IGW(igw) 생성 + VPC 연결
- [ ] Route table(public) — 서브넷 연결 + 0.0.0.0/0 → igw
- [ ] EC2(tiger) 런치 — t3.nano, 키페어 tiger.pem, public IP 자동 할당
- [ ] pem을 ~/.ssh로 이동 + `chmod 400 ~/.ssh/tiger.pem` ← 문서에 없는 함정!
- [ ] ~/.ssh/config 등록 → `ssh tiger` 접속
- [ ] SSM DHMC 활성화 + ssm-agent 재시작
- [ ] mise + Node 26 설치 → api-server 실행
- [ ] SG에 3000 포트 인바운드 추가 → `curl <public-ip>:3000` 확인
- [ ] **실습 종료 후 인스턴스 중지/종료 + 3000 포트 규칙 삭제**

## 막힌 것 / 해결

- (실습하며 기록)

## 질문할 것

- (다음 세션 전 정리)
