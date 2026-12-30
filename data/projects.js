
/*
 * DM Portfolio — 프로젝트 데이터
 * 공개용 정보만 포함
 */

window.DM_PROJECTS = [
    {
        id: 'mega',
        number: 'MAIN PROJECT',
        type: 'main',
        category: 'cloud',
        open: true,
        label: 'TEAM / CLOUD TICKETING INFRA',

        title: '메가티켓 (Mega Ticket)',
        subtitle: '대규모 동시 접속 티켓 예매 클라우드 인프라 · 6인 팀 프로젝트 (2026.11.16 ~ 12.14)',
        lead: '역할 · IaC · CI/CD',

        description:
            '티켓 예매처럼 순간 트래픽이 몰리는 서비스를 AWS EKS 위에 안정적으로 올린 6인 팀 프로젝트입니다. 제가 맡은 파트는 IaC(Terraform)와 CI/CD(GitHub Actions · Argo CD)로, 같은 환경을 코드로 재현하고 Git 커밋 하나로 검증·배포가 자동화되도록 구성했습니다.',

        tags: [
            'Amazon EKS',
            'Terraform',
            'GitHub Actions',
            'Argo CD',
            'OIDC',
            'IRSA',
            'Karpenter',
            'Helm'
        ],

        metrics: [
            ['역할', 'IaC · CI/CD'],
            ['Terraform 모듈', '17개 (prd · dr 공용)'],
            ['인증 방식', 'OIDC 임시 키'],
        ],

        architecture:
            'images/architecture/mega/mega-cicd-architecture.png',

        architectureText:
            'GitHub Actions(CI) → 웹 S3·CloudFront / 서버 이미지 ECR · Argo CD(GitOps) → EKS 반영 · 클러스터 접속정보 외부 비노출, 롤백은 revert 한 번',

        features: [
            {
                no: '01',
                icon: '⌘',
                title: 'IaC — Terraform',
                text: 'VPC·EKS·DB 등 17개 모듈화 · prd/dr 환경 분리 · State는 S3+KMS, 비밀값은 Git 밖(Secrets Manager)'
            },
            {
                no: '02',
                icon: '◉',
                title: '키 없는 인증 — OIDC',
                text: 'GitHub Actions가 OIDC로 STS 임시 키 발급 · 장기 액세스 키 미사용 · Role별 권한 분리'
            },
            {
                no: '03',
                icon: '▣',
                title: 'CI — GitHub Actions',
                text: 'PR 검증 → main 병합 시 웹은 S3·CloudFront, 서버는 이미지 ECR 업로드 후 태그 커밋'
            },
            {
                no: '04',
                icon: '⟳',
                title: 'CD — Argo CD (GitOps)',
                text: 'Git 태그 커밋 감시 → EKS 반영 · Self-Heal 자동 복구 · App of Apps · revert 롤백'
            },
            {
                no: '05',
                icon: '⚷',
                title: '비밀값 보호 — IRSA',
                text: 'Secrets Manager에 앱별 분리 보관 · Pod별 IRSA로 자기 시크릿만 최소 권한 접근'
            },
            {
                no: '06',
                icon: '↗',
                title: '비용 최적화 — Karpenter',
                text: '평시 user 노드 0대 · 피크 때만 자동 확장(0→6) · 종료 시 노드 0·DB 중지 런북'
            }
        ],

        galleries: [
            {
                id: 'iac',
                label: 'IaC (Terraform)',
                heading: 'Infrastructure as Code',
                summary: '모듈화 · 키 없는 인증 · 상태/비밀값 보호 · plan·apply',
                items: [
                    ['mega-iac-modules.jpg', 'Terraform Modules', '17개 공통 모듈 · prd·dr 공용'],
                    ['mega-iac-oidc.jpg', '키 없는 AWS 인증', 'OIDC · STS · IAM 임시 키'],
                    ['mega-iac-secrets.jpg', 'State·비밀값 보호', 'S3+KMS · Secrets Manager · IRSA'],
                    ['mega-iac-planapply.jpg', '인프라 배포 plan·apply', 'PR 검증 → 승인 → apply']
                ]
            },
            {
                id: 'cicd',
                label: 'CI/CD (GitOps)',
                heading: 'CI/CD 파이프라인',
                summary: 'GitHub Actions 검증·빌드 · Argo CD 자동 배포',
                items: [
                    ['mega-cicd-overview.jpg', 'CI/CD 개요', 'GitHub Actions(CI) · Argo CD(CD)'],
                    ['mega-cicd-appofapps.jpg', 'Argo CD App of Apps', 'Root App이 하위 앱 배포·관리'],
                    ['mega-cicd-argocd.jpg', 'Argo CD 동기화', 'Healthy · Synced 상태 관리'],
                    ['mega-cicd-trouble.jpg', '트러블슈팅', 'ALB 분리 · 변수 통합 · 동기화 복구']
                ]
            }
        ],

        troubleshooting: [
            {
                issue: 'Ingress 삭제 시 ALB까지 삭제될 수 있는 결합 문제',
                solution: 'ALB·Target Group은 Terraform으로 관리하고 TargetGroupBinding으로 Pod 자동 등록·해제',
                result: 'ALB 독립 관리 · 앱 재배포에도 ALB/DNS 유지'
            },
            {
                issue: '실행 환경·변수 관리 이원화 (GitLab CI + Terraform Cloud)',
                solution: 'GitHub Actions + S3 State(KMS) 구조로 전환해 실행·상태·변수를 한 곳으로',
                result: '관리 구조 단순화 · 상태/비밀값 보호 일원화'
            },
            {
                issue: '노드 0대 구간 CronJob 실패로 Argo CD Degraded',
                solution: '실패 Job 정리 후 배치 수동 재실행 · 종료 전 CronJob suspend로 재발 방지',
                result: '변경 반영 후 정상화 · 재시작 절차 문서화(런북)'
            }
        ],

        outcomes: [
            'Terraform 17개 모듈로 prd·dr 환경을 동일하게 코드 재현',
            'OIDC·IRSA로 장기 키 없는 최소 권한 인증 구성',
            'GitHub Actions + Argo CD GitOps 자동 배포 · revert 롤백',
            'Karpenter 수요 기반 확장 · 종료 런북으로 비용 최적화'
        ]
    },

    {
        id: 'main',
        number: 'SUB PROJECT 01',
        type: 'main',
        category: 'cloud',
        open: false,
        label: 'PERSONAL / END-TO-END INFRASTRUCTURE',

        title: 'DM Ticket',
        subtitle: '동시 접속을 고려한 티켓 예매 인프라 · 개인 프로젝트 (2026.11.10 ~ 11.15)',
        lead: '대기열, 좌석 선점, 운영 모니터링까지',

        description:
            'Redis 입장 제어 · MySQL 좌석 동시성 · Kubernetes 서비스 배포 · GitLab CI/CD · Prometheus/Grafana 운영 모니터링',

        tags: [
            'Kubernetes',
            'Docker',
            'GitLab CI/CD',
            'FastAPI',
            'MySQL',
            'Redis',
            'Prometheus',
            'Grafana',
            'Ansible'
        ],

        metrics: [
            ['입장 허용 인원', '3명'],
            ['좌석 임시 점유', '10분'],
        ],

        architecture:
            'images/architecture/main/main-architecture.png',

        architectureText:
            '애플리케이션 · 데이터베이스 · 대기열 · CI/CD · 모니터링 · 운영 점검',

        features: [
            {
                no: '01',
                icon: '↗',
                title: '트래픽 입장 제어',
                text: 'Redis Sorted Set + Lua 기반 대기열 · 동시 입장 3명 제한'
            },
            {
                no: '02',
                icon: '◎',
                title: '좌석 중복 예약 차단',
                text: 'MySQL 행 잠금 · HELD → CONFIRMED 상태 전이'
            },
            {
                no: '03',
                icon: '▣',
                title: '배포 파이프라인',
                text: 'GitLab Runner · 컨테이너 이미지 빌드 · Kubernetes 배포'
            },
            {
                no: '04',
                icon: '◉',
                title: '운영 가시성',
                text: 'Prometheus · Grafana · k6 · Ansible 상태 점검'
            }
        ],

        galleries: [
            {
                id: 'flow',
                label: '서비스 흐름',
                heading: '사용자 예매 흐름',
                summary: '대기열 진입부터 좌석 선점과 결제까지',
                items: [
                    [
                        '메인페이지.png',
                        '공연 메인 페이지',
                        '공연 탐색과 예매 진입 화면'
                    ],
                    [
                        '대기열화면.png',
                        '대기열 화면',
                        '입장 대기 순서와 진행 상태'
                    ],
                    [
                        '좌석선택.png',
                        '좌석 선택',
                        '예약 가능한 좌석 상태 확인'
                    ],
                    [
                        '좌석선택완료시점유_결제완료시좌석확정.png',
                        '좌석 점유와 확정',
                        '좌석확정 시 HELD · 결제 완료 시 CONFIRMED'
                    ],
                    [
                        '결제완료.png',
                        '결제 완료',
                        '최종 예매 완료 화면'
                    ]
                ]
            },

            {
                id: 'queue',
                label: 'Redis 대기열',
                heading: '접속 집중 대응',
                summary: '입장 인원 제어와 Redis 상태 확인',
                items: [
                    [
                        '3명이상_좌석선택진행시_대기열화면.png',
                        '대기열 진입',
                        '동시 입장 한도 초과 시 대기 처리'
                    ],
                    [
                        'redis-대기열에서 입장허가상태.png',
                        '입장 권한 부여',
                        'Redis 대기 상태에서 입장 허용으로 전환'
                    ],
                    [
                        '입장허용된사용자admitted.png',
                        'Admitted 상태',
                        '입장 허용 사용자 상태 확인'
                    ],
                    [
                        'redis데이터베이스.png',
                        'Redis 데이터',
                        '대기열 관련 데이터 확인'
                    ]
                ]
            },

            {
                id: 'database',
                label: 'DB 동시성',
                heading: '좌석 상태 일관성',
                summary: '동일 좌석 경쟁 요청과 DB 트랜잭션 확인',
                items: [
                    [
                        '예약 동시성 통합 테스트.png',
                        '동시 예약 통합 테스트',
                        '동일 좌석 요청에 201 / 409 응답'
                    ],
                    [
                        '중복방지됨.png',
                        '중복 예약 차단',
                        '경쟁 요청 중 한 건만 선점 성공'
                    ],
                    [
                        '좌석점유완료_로컬벤치mysql.png',
                        'MySQL 좌석 상태',
                        'DB에서 HELD 상태 확인'
                    ],
                    [
                        '결제후_안정성테스트.png',
                        '결제 후 상태 확인',
                        '결제 이후 좌석 상태 검증'
                    ]
                ]
            },

            {
                id: 'deployment',
                label: '배포 자동화',
                heading: '컨테이너 기반 배포',
                summary: 'GitLab 파이프라인과 Kubernetes 워크로드',
                items: [
                    [
                        '깃랩파이프라인.png',
                        'GitLab 파이프라인',
                        '자동화 파이프라인 실행 결과'
                    ],
                    [
                        '쿠버네티스배포완료.png',
                        'Kubernetes 배포',
                        '애플리케이션 워크로드 상태'
                    ],
                    [
                        '노드확인.png',
                        '노드 구성',
                        'kind 클러스터 노드 확인'
                    ]
                ]
            },

            {
                id: 'observability',
                label: '모니터링',
                heading: '서비스 운영 가시성',
                summary: '메트릭 수집 · 대시보드 · 부하 테스트',
                items: [
                    [
                        '그라파나_대쉬보드정리.png',
                        'Grafana 대시보드',
                        'RPS·응답시간 시각화'
                    ],
                    [
                        '프로메테우스확인.png',
                        'Prometheus',
                        '애플리케이션 메트릭 수집'
                    ],
                    [
                        'k6부하테스트결과.png',
                        'k6 부하 테스트',
                        '요청 처리 결과 확인'
                    ],
                    [
                        '오류율확인.png',
                        '오류율 확인',
                        '실행 결과의 실패 요청 분석'
                    ]
                ]
            }
        ],

        troubleshooting: [
            {
                issue: '동시 요청 시 동일 좌석 중복 점유 위험',
                solution:
                    'MySQL SELECT ... FOR UPDATE와 트랜잭션 기반 상태 변경',
                result: '한 요청 201 · 경쟁 요청 409'
            },
            {
                issue: '결제 중 좌석 상태 유지 및 반환',
                solution:
                    '10분 HELD · 결제 성공 시 확정 · 취소/만료 시 해제',
                result: '점유 취소 · 결제 실패 시나리오 통합 테스트 통과'
            }
        ],

        outcomes: [
            '동일 좌석 중복 예약 차단',
            '좌석 점유 · 취소 · 결제 실패 흐름 확인',
            'GitLab CI/CD와 Kubernetes 배포 구성',
            'Prometheus·Grafana 관측 환경',
            'Ansible 읽기 전용 운영 점검 10개 성공'
        ]
    },

    {
        id: 'sub01',
        number: 'SUB PROJECT 02',
        type: 'aws',
        category: 'cloud',
        open: false,
        label: 'AWS / COMPUTE & DELIVERY',

        title: 'AWS Auto Scaling & CodeDeploy',
        subtitle: 'EC2 기반 확장형 웹 인프라와 배포 자동화 · 부트캠프 실습',
        lead: '인프라 확장과 애플리케이션 배포 흐름을 하나로',

        description:
            'Terraform 리소스 모듈화 · ALB 트래픽 분산 · EC2 Auto Scaling · CodePipeline/CodeDeploy 배포 흐름',

        tags: [
            'Terraform',
            'Amazon VPC',
            'Application Load Balancer',
            'EC2 Auto Scaling',
            'Amazon ECR',
            'CodePipeline',
            'CodeDeploy'
        ],

        features: [
            {
                no: '01',
                icon: '▥',
                title: 'Network',
                text: 'VPC · Public/Private Subnet · NAT · 보안 그룹'
            },
            {
                no: '02',
                icon: '↗',
                title: 'Compute Scaling',
                text: 'ALB 연결 · EC2 Auto Scaling (min 1 / desired 2 / max 3)'
            },
            {
                no: '03',
                icon: '▣',
                title: 'Continuous Delivery',
                text: 'GitHub Actions · ECR · CodePipeline · CodeDeploy'
            },
            {
                no: '04',
                icon: '⌘',
                title: 'Infrastructure as Code',
                text: 'Terraform 모듈 기반 리소스 구성'
            }
        ],

        process: [
            [
                '01',
                'Infrastructure',
                'Terraform 네트워크·ALB·ASG 리소스 모듈화'
            ],
            [
                '02',
                'Image Delivery',
                'GitHub Actions 기반 컨테이너 이미지 빌드 및 ECR 연동'
            ],
            [
                '03',
                'Deployment',
                'CodePipeline과 CodeDeploy 기반 배포 단계 구성'
            ],
            [
                '04',
                'Traffic Routing',
                'ALB를 통한 EC2 Auto Scaling 인스턴스 트래픽 분산'
            ]
        ],

        troubleshooting: [
            {
                issue: '리소스 간 배포 의존성',
                solution:
                    '네트워크 → 컴퓨팅 → 배포 서비스 순서로 모듈 및 참조 관계 정리',
                result: 'Terraform 및 배포 리소스 구성 코드 정리'
            }
        ],

        outcomes: [
            'Terraform 기반 VPC·ALB·ASG 구성',
            'EC2 Auto Scaling 최소 1 · 희망 2 · 최대 3 설정',
            'ECR · CodePipeline · CodeDeploy 연계 구성'
        ]
    },

    {
        id: 'sub02',
        number: 'SUB PROJECT 03',
        type: 'eks',
        category: 'cloud',
        open: false,
        label: 'AWS / KUBERNETES & DATA',

        title: 'AWS EKS & RDS Infrastructure',
        subtitle: '관리형 Kubernetes와 데이터 계층 연동 · 부트캠프 실습',
        lead: '애플리케이션과 데이터 계층을 분리한 AWS 서비스 구조',

        description:
            'EKS 워크로드 · ALB Ingress · RDS Proxy/MySQL · Secrets Manager · GitOps 배포 구성. HPA·Rolling Update는 별도 EKS 실습 사례.',

        tags: [
            'Terraform',
            'Amazon EKS',
            'ALB Ingress',
            'Amazon RDS',
            'RDS Proxy',
            'Secrets Manager',
            'Argo CD'
        ],

        features: [
            {
                no: '01',
                icon: '⬡',
                title: 'Managed Kubernetes',
                text: 'Amazon EKS · Node Group · Deployment · Service'
            },
            {
                no: '02',
                icon: '↗',
                title: 'Application Routing',
                text: 'AWS Load Balancer Controller · ALB Ingress'
            },
            {
                no: '03',
                icon: '▤',
                title: 'Database Access',
                text: 'RDS MySQL · RDS Proxy · Secrets Manager'
            },
            {
                no: '04',
                icon: '⟳',
                title: 'Deployment Workflow',
                text: 'GitHub Actions · ECR · Argo CD 구성'
            }
        ],

        process: [
            [
                '01',
                'EKS Foundation',
                'Terraform 기반 VPC·EKS·Node Group 정의'
            ],
            [
                '02',
                'Application Routing',
                'Frontend·Backend 워크로드 및 ALB Ingress 구성'
            ],
            [
                '03',
                'Database Connectivity',
                'RDS Proxy 경유 MySQL 연결 및 Secrets Manager 연계'
            ],
            [
                '04',
                'Deployment Resources',
                'CI/CD · Argo CD 구성과 별도 HPA 실습 정리'
            ]
        ],

        troubleshooting: [
            {
                issue: 'EKS 워크로드와 데이터베이스 연결 경로',
                solution:
                    'Ingress·Service·보안 그룹·RDS Proxy 연결 관계 분리',
                result: '서비스별 네트워크와 데이터 흐름을 아키텍처로 구조화'
            }
        ],

        outcomes: [
            'Terraform 기반 EKS·RDS 인프라 구성',
            'ALB Ingress · RDS Proxy · Secrets Manager 연동 설계',
            'GitHub Actions · Argo CD 배포 리소스 구성'
        ]
    },

    {
        id: 'crm',
        number: 'FRONTEND 01',
        type: 'frontend',
        category: 'frontend',
        open: true,
        label: 'FRONTEND / 화면기획 · 프론트엔드',

        title: '그란코 고객관리시스템 (CRM 1.0)',
        subtitle: '화면기획 및 프론트엔드 · 그란코 (2024.12 ~ 2025.03)',
        lead: '영업 프로세스를 반영한 사내 고객관리 시스템',

        description:
            '문의·상담·계약·수주로 이어지는 영업 업무를 시스템화한 사내 CRM입니다. 업무 분석과 화면 기획(IA·화면 흐름)부터 Figma 디자인, React 구현, API 연동까지 담당해 영업팀이 직접 사용하는 CRM 1.0을 완성했습니다.',

        tags: ['React', 'TypeScript', 'SCSS', 'Figma', 'REST API', 'GitLab'],

        metrics: [
            ['역할', '화면기획 · UI/UX · 프론트엔드'],
            ['기간 · 인원', '2024.12~2025.03 · 4인'],
        ],

        features: [
            {
                no: '01',
                icon: '▥',
                title: '업무 분석 · 기획',
                text: '문의·상담·계약·수주 단계 정의 · IA 및 화면 흐름 설계'
            },
            {
                no: '02',
                icon: '◎',
                title: 'UI/UX 디자인',
                text: 'Figma로 공통 UI·일관성 설계 · 자주 쓰는 정보 접근성 고려'
            },
            {
                no: '03',
                icon: '▣',
                title: '프론트엔드 구현',
                text: 'React · TypeScript · SCSS 기반 화면 구현'
            },
            {
                no: '04',
                icon: '⟳',
                title: 'API 연동 · 테스트',
                text: 'REST API 연동 및 기능 테스트 · 영업팀 실사용 검증'
            }
        ],

        galleries: [
            {
                id: 'screen',
                label: '구현 화면',
                heading: 'CRM 구현 화면',
                summary: '실제 구현 화면 · 민감정보 블러 + 구현 내용 표기',
                items: [
                    ['crm-main.jpg', '고객사 지도 · 검색', '지도 연동 · 고객사 마커·검색 화면 구현'],
                    ['crm-list.jpg', '업무 관리', '문의·제안·계약·납품 진행단계 관리 화면 구현'],
                    ['crm-form.jpg', '고객사 등록', '회원 등록 폼·주소 검색 화면 구현']
                ]
            },
            {
                id: 'flow',
                label: '영업 흐름',
                heading: '영업 프로세스 흐름',
                summary: '문의 → 상담 → 계약 → 수주 단계 설계',
                items: [
                    ['crm-flow.png', '영업 프로세스', '문의부터 수주까지 업무 단계를 시스템화']
                ]
            }
        ],

        troubleshooting: [
            {
                issue: '구현에 집중해 작업 순서·우선순위 정리가 부족',
                solution: '요구사항·작업 범위를 먼저 명확히 하고 기능별 우선순위·검토 절차 수립',
                result: '사전 검토·단계적 작업 관리의 중요성을 체득'
            }
        ],

        outcomes: [
            '계획 단계에 머물던 CRM을 개발 버전으로 구현',
            '영업팀이 직접 사용하는 CRM 1.0 완성',
            '기획부터 프론트엔드 구현까지 전 과정 수행'
        ]
    },

    {
        id: 'juyeon',
        number: 'FRONTEND 02',
        type: 'frontend',
        category: 'frontend',
        open: false,
        label: 'FRONTEND / 화면기획 · 프론트엔드',

        title: '주연테크 모니터링 대시보드',
        subtitle: '화면기획 및 프론트엔드 · 그란코 (2024.10 ~ 11)',
        lead: '구리이온 포집 센서 데이터 실시간·이력 대시보드',

        description:
            '구리이온 포집 공정의 센서 데이터를 실시간과 이력으로 시각화한 React 대시보드입니다. ECharts 기반 그래프와 Redux 상태 관리로 실시간 모니터링과 이력 조회 화면을 구현했습니다.',

        tags: ['React', 'Redux', 'ECharts', 'Tailwind CSS', 'REST API'],

        metrics: [
            ['역할', '화면기획 · 프론트엔드'],
            ['핵심', 'ECharts 실시간 차트'],
        ],

        features: [
            {
                no: '01',
                icon: '◉',
                title: '실시간 모니터링',
                text: '센서 데이터를 실시간 수신·갱신하는 대시보드 화면'
            },
            {
                no: '02',
                icon: '▦',
                title: '이력 조회',
                text: '기간별 측정 이력 조회 및 데이터 테이블 구성'
            },
            {
                no: '03',
                icon: '↗',
                title: '데이터 시각화',
                text: 'ECharts 기반 영역·추이 그래프로 지표 시각화'
            },
            {
                no: '04',
                icon: '⌘',
                title: '상태 관리',
                text: 'Redux로 센서·차트 상태 관리 · 컴포넌트 구조화'
            }
        ],

        galleries: [
            {
                id: 'dash',
                label: '대시보드',
                heading: '모니터링 대시보드',
                summary: '실제 코드 기반 재현 · 구현 내용 표기 (샘플 데이터)',
                items: [
                    ['juyeon-realtime.jpg', '실시간 [분리형]', '6개 센서 실시간 라인차트 구현'],
                    ['juyeon-overall.jpg', '실시간 [통합형]', '다중 센서 통합 그래프 · 실시간 상태창'],
                    ['juyeon-history.jpg', '히스토리 조회', '기간·항목 조회 필터 + 이력 차트·테이블']
                ]
            }
        ],

        process: [
            ['01', '요구 분석', '모니터링 지표·화면 요구사항 정리'],
            ['02', '화면 설계', '실시간·이력 페이지 구조 및 컴포넌트 설계'],
            ['03', 'React 구현', '컴포넌트·Redux 상태 구성 및 화면 구현'],
            ['04', '차트 연동', 'ECharts 그래프와 API 데이터 연동']
        ],

        outcomes: [
            '실시간·이력 모니터링 대시보드 구현',
            'ECharts 기반 센서 데이터 시각화',
            'Redux 상태 관리 기반 컴포넌트 구조화'
        ]
    },

    {
        id: 'crosswalk',
        number: 'AI 01',
        type: 'ai',
        category: 'ai',
        open: true,
        label: 'AI / 객체탐지 · 컴퓨터비전',

        title: '스마트 횡단보도 위험도 분석',
        subtitle: 'AI 객체탐지 기반 보행 안전 분석 · 3인 팀 프로젝트 (2026.05 ~ 2026.06)',
        lead: '객체탐지와 ROI 분석으로 위험 상황을 실시간 판단',

        description:
            'YOLO 객체탐지로 보행자·차량을 인식하고, ROI 기반 위치 분석과 객체 트래킹, 접근도 계산으로 위험도를 실시간 산출하는 AI 분석 MVP입니다. 저는 객체인식 모델 적용과 ROI·위험도 판단 로직 구현을 담당했습니다.',

        tags: ['Python', 'YOLO11s', 'OpenCV', 'ROI 분석', 'Object Tracking'],

        metrics: [
            ['역할', '모델 적용 · 위험도 로직'],
            ['위험도', '0 ~ 100 점수화'],
        ],

        features: [
            {
                no: '01',
                icon: '◉',
                title: '객체 탐지',
                text: 'YOLO11s로 보행자·차량 Detection'
            },
            {
                no: '02',
                icon: '▥',
                title: 'ROI 위치 분석',
                text: '관심 영역(ROI) 기반 보행자·차량 위치 판단'
            },
            {
                no: '03',
                icon: '⟳',
                title: '객체 트래킹',
                text: '프레임 간 객체 추적으로 이동·정지 상태 분석'
            },
            {
                no: '04',
                icon: '↗',
                title: '위험도 산출',
                text: '접근도·거리 기반 위험도 점수(0~100) · 증가/감소 요인 표시'
            }
        ],

        galleries: [
            {
                id: 'ai',
                label: '탐지 · 위험도',
                heading: '객체 탐지 · 위험도 분석',
                summary: 'ROI 기반 보행자·차량 탐지와 위험 상황 감지',
                items: [
                    ['ai-crosswalk-01.jpg', 'ROI 활성 · 객체 탐지', '횡단보도 ROI 설정 · 보행자/차량 실시간 탐지'],
                    ['ai-crosswalk-02.jpg', '위험 감지 (빨강)', '차량이 ROI 접근 시 위험 표시 · 위험도 88/100']
                ]
            }
        ],

        process: [
            ['01', 'Detection', 'YOLO11s로 보행자·차량 객체 탐지'],
            ['02', 'ROI 분석', '관심 영역 기반 위치·상태 분석'],
            ['03', 'Tracking', '객체 추적으로 이동·정지 판단'],
            ['04', 'Risk Score', '접근도·거리 기반 위험도 실시간 산출']
        ],

        outcomes: [
            '보행자·차량 Detection 및 안정적 Tracking',
            'ROI·접근도 기반 실시간 위험도 산출',
            'AI 분석 MVP 구현 (위험도 0~100 · 요인 표시)'
        ]
    }
];
