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

- [x] VPC(jungle) 생성 — 10.1.0.0/16
- [x] Subnet(public-a-1) — 10.1.1.0/24, AZ: ap-northeast-2a
- [x] IGW(igw) 생성 + VPC 연결
- [x] Route table(public) — 서브넷 연결 + 0.0.0.0/0 → igw
- [x] EC2(tiger) 런치 — t3.nano, 키페어 tiger.pem, public IP 자동 할당
- [x] pem을 ~/.ssh로 이동 + `chmod 400 ~/.ssh/tiger.pem` ← 문서에 없는 함정!
- [x] ~/.ssh/config 등록 → `ssh tiger` 접속
- [x] SSM DHMC 활성화 + ssm-agent 재시작
- [x] mise + Node 26 설치 → api-server 실행
- [x] SG에 3000 포트 인바운드 추가 → `curl <public-ip>:3000` 확인
- [x] **실습 종료 후 인스턴스 중지/종료 + 3000 포트 규칙 삭제**

## 막힌 것 / 해결 (2026-08-11 완주)

1. **~/.ssh/config 저장 실패** — 처음에 `sudo vim`으로 열어 root 소유 스왑 파일(.config.swp)이
   생겼고, 이후 일반 사용자로 열자 Read-Only로 열려 저장 불가. sudo로 저장해 "sudo가 답"으로
   착각할 뻔 → 진짜 원인은 스왑 파일. **교훈: 홈(~) 아래 파일은 sudo 없이 편집. "권한 문제 같은데?"
   싶으면 `ls -la`로 소유자 먼저 확인.**
2. **EADDRINUSE (포트 3000 사용 중)** — 로컬 테스트 중 이전 서버 프로세스가 포트를 잡고 있었음.
   해결: `lsof -ti :3000 | xargs kill`. 서버 운영 최다 빈출 에러를 실습 중 자연 체험.
3. **IAM 사용자 = 껍데기 문제** — 사용자만 만들면 권한(정책)·로그인 수단(비밀번호)이 없음.
   신원/권한/로그인 3요소가 별개라는 것 체득.
4. **Identity Center 비용 함정 회피** — Organizations 생성 시 프리 플랜 크레딧 즉시 소멸 경고를
   읽고 중단, IAM 사용자로 선회. 경고문 읽는 습관 = 요금 방어.

## 질문할 것 (다음 세션)

- 회사 VPC CIDR 설계 기준? 환경(dev/prod)별 대역 할당 규칙 있는지 (8천개짜리 서브넷은 EKS용?)
- 우리 인프라는 Terraform 같은 IaC로 관리? 코드 리포 열람 가능한지
- 개인 계정 Identity Center 회피 판단이 맞았는지
- (녹화 관련) 세션 로컬 녹화(Win+Alt+R / ⌘⇧5) 후 드라이브 공유 가능한지
