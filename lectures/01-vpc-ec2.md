# 사전 준비

- AWS 계정
- 작업용 IAM 계정 생성 및 MFA 설정

# VPC

Your VPCs > Create VPC

- Name tag: jungle
- IPv4 CIDR: 10.1.0.0/16

Subnets > Create Subnet

- VPC ID: jungle
- Subnet name: public-a-1
- Availability Zone: ap-northeast-a-1
- IPv4 subnet CIDR block: 10.1.1.0/24

Internet gateways > Create internet gateway

- Name tag: igw

Internet gateways > igw > Actions > Attach to VPC

- Available VPCs: jungle

Route tables > Create route table

- Name: public
- VPC: jungle

Route tables > public > Actions > Edit subnet associations

- public

Route tables > public > Edit routes

- Add route
  - Destination: 0.0.0.0/0
  - Target: Internet Gateway > igw

# EC2

Instances > Launch an instance

- Name: tiger
- Instance type: t3.nano or free tier eligible
- Key pair name > Create key pair
  - Key pair name: tiger → 생성 시 즉시 .pem 파일이 다운로드 된다.
- VPC: jungle
- Auto-assign public IP: Enable
- Security group name: tiger-sg
- Description: tiger-sg

접속 테스트

```
ssh ec2-user@<public-ip> -i ~/Downloads/tiger.pem
```

`~/.ssh` 안에 pem 파일을 복사해 넣고 `~/.ssh/config` 파일에 다음 같은 내용을 넣는다.

```
Host tiger
    HostName <public-ip>
    User ec2-user
    IdentityFile ~/.ssh/tiger.pem
```

이후로는 다음과 같이 접속 가능하다.

```
ssh tiger
```

# AWS Systems Manager

Settings > Enable DHMC

ssm-agent 서비스 재시작 필요

```
sudo systemctl restart amazon-ssm-agent
```

# OS 설정 및 서버 실행

## 기본 도구 설치

mise 설치 (nvm, fnm, n, asdf, 다른 것도 가능)

```
curl https://mise.run | sh
echo "eval \"\$(/home/ec2-user/.local/bin/mise activate bash)\"" >> ~/.bashrc
```

시스템 라이브러리 설치 (Node.js에 필요)

```
sudo dnf install -y libatomic
```

Node.js 설치

```
mise use -g node@26
```

## 서버 생성

`app` 디렉토리 생성 후 안에 `index.js` 파일을 만들어 리포지토리 `api-server/index.js` 내용을 복사한다.

실행

```
node index.js
```

EC2 > Security Groups > tiger-sg > Edit inbound rules

- Add rule
  - Port range: 3000
  - Source: Anywhere-IPv4

테스트

```
curl <public-ip>:3000
```
