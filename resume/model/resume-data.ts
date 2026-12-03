import type {
  Experience,
  PersonalInfo,
  PersonalProject,
  Education,
  Activity,
  Certification,
  ResumeHighlight,
  ResumeCapability,
  ResumeSummaryExperience,
  WorkingPrinciple,
} from '@/resume/model/types';

export const personalInfo: PersonalInfo = {
  name: '박은우',
  birthDate: '1996.07.20',
  position: 'Backend / Data Platform Engineer',
  email: 'une@kakao.com',
  phone: '+82 01029139706',
  github: 'https://github.com/dev-wooyeon',
  blog: 'https://ark-log.vercel.app',
  skillGroups: [
    {
      category: 'Backend',
      skills: ['Java', 'Spring Boot', 'Spring Batch', 'JPA', 'QueryDSL'],
      description:
        '결제·정산·송금 도메인의 거래 상태, 정산 기준, 운영 백오피스 구현',
    },
    {
      category: 'Data Platform',
      skills: ['MySQL', 'ClickHouse', 'Kafka', 'Flink', 'Athena'],
      description:
        'CDC 기반 분석 파이프라인, 대용량 정산 배치, 실시간 집계 실험',
    },
    {
      category: 'Cloud & Automation',
      skills: ['AWS', 'AWS DMS', 'AWS Glue', 'Grafana', 'MCP/Codex'],
      description:
        '반복 장애 확인 절차와 운영 분석 흐름을 리포트와 자동화로 전환',
    },
  ],
  introduction:
    '서비스의 완성도는 기능 수만으로 결정되지 않는다고 봅니다. 데이터가 정확히 쌓이고, 일관된 기준으로 흐르며, 여러 팀이 믿고 사용할 수 있어야 합니다. 저는 결제·정산·IoT 도메인에서 그런 구조를 만드는 일에 몰입해 왔습니다.',
};

export const resumeHighlights: ResumeHighlight[] = [
  {
    label: '분석 리드타임',
    value: '1~2시간 -> 즉시 조회',
    description: '운영 DB 직접 조회와 수동 검증을 CDC 기반 분석 계층으로 전환',
  },
  {
    label: '백오피스 응답',
    value: '15,000ms -> 2,000ms',
    description:
      '병목 쿼리, N+1, 페이지네이션을 정리해 반복 조회 대기 시간 축소',
  },
  {
    label: '정산 데이터',
    value: '400만 건+',
    description: '반기별 사업자 구간 변경과 과거 거래 소급 정산 흐름을 자동화',
  },
  {
    label: '지급대행 구축',
    value: '30개+ 테이블 / 19개 API',
    description: '거래·정산·송금 책임을 분리하고 초기 고객사 연동 흐름을 검증',
  },
];

export const resumeSummaryExperiences: ResumeSummaryExperience[] = [
  {
    company: '디에스엠',
    roleLines: ['모노리스 사업부', 'Connectivity Platform'],
    period: '2023 - 현재',
    projects: [
      {
        title: '레거시 시스템 청산',
        role: '분석·전환·종료 · 단독 담당',
        achievements: [
          'APM·로그·Trace로 실제 호출과 외부 연동 사용 여부를 분석',
          '사용 여부가 불명확한 기능은 Feature Toggle로 분리하고 단계적으로 종료',
          '레거시 서버 12대를 종료해 월 $3,600 유지비 제거',
        ],
      },
      {
        title: '에러 분석 자동화',
        achievements: [
          '로그·TraceId·API 경로·코드 링크를 한 리포트로 통합',
          '1분 주기로 에러 Trace를 수집하고 동일 사건의 발생 횟수와 관측 내용 정리',
          '긴급도 분류와 소스 코드 맥락을 함께 제공해 대응 우선순위 판단 지원',
        ],
      },
    ],
  },
  {
    company: '엑심베이',
    roleLines: ['PG Platform Team'],
    period: '2019 - 2023',
    projects: [
      {
        title: '지급대행 플랫폼 구축',
        role: '프로젝트 리드 · 백엔드 3인',
        achievements: [
          '거래·정산·송금 책임을 분리하고 30개 이상 테이블을 도메인 기준으로 재설계',
          '핵심 로직 테스트 100개 이상과 CI 자동 검증으로 변경 영향 확인',
          '기획팀·고객사와 범위와 일정을 조율해 주어진 일정 내 고객사 연동 완료',
        ],
        links: [
          {
            label: '회고',
            href: '/blog/payment-system-design',
          },
        ],
      },
      {
        title: '차액 정산 자동화',
        role: '설계·구현 · 단독 담당',
        achievements: [
          '반기별 400만 건 이상 정책 데이터를 자산화하고 배치 입력으로 DB 입출력을 약 4천 회로 축소',
          '원천 스냅샷과 구간 변경 이력을 보존해 과거 거래의 소급 정산 지원',
          '거래 시점과 정책 이력을 매칭해 차액 계산과 정산 결과 추적 가능',
        ],
        links: [
          {
            label: '회고',
            href: '/blog/settlement-automation',
          },
        ],
      },
      {
        title: '백오피스 성능 개선',
        achievements: [
          '병목 쿼리·N+1·페이지네이션 개선으로 주요 조회 시간을 15초에서 2초로 단축',
          '정산 집계·상태 전환·리포트 생성을 자동화해 주당 4시간 이상 운영 업무 절감',
          '긴급·일반 알림을 분리해 장애 발생 시 5분 이내 인지·대응 가능',
        ],
        links: [
          {
            label: '회고',
            href: '/blog/operation-automation',
          },
        ],
      },
    ],
  },
  {
    company: '개인 프로젝트',
    roleLines: ['데이터 엔지니어링'],
    projects: [
      {
        title: '실시간 CTR 집계 파이프라인',
        role: '개인 프로젝트',
        achievements: [
          'Kafka·Flink로 지연 이벤트를 고려한 Event Time 기반 CTR 집계 구성',
          'Redis와 Serving API를 제거하고 ClickHouse MV로 통합해 약 1GB 메모리 확보',
          'M1 8GB 로컬 환경에서 평균 초당 1~2만 건, 스파이크 약 5.5만 건 처리',
        ],
        links: [
          {
            label: '구축기',
            href: '/blog/ctr-pipeline',
          },
          {
            label: '성능개선기',
            href: '/blog/macbook-air-m1-life',
          },
        ],
      },
    ],
  },
];

export const resumeAdditionalSections: ResumeSummaryExperience[] = [
  {
    company: '활동',
    roleLines: [],
    projects: [
      {
        title: '착착 · chakchak',
        role: '개인 서비스 개발·운영',
        achievements: [
          '포켓몬 띠부씰 수집과 구매·판매·교환 의도를 관리하는 모바일 도감 서비스 운영',
          '거래 상태와 공유 PNG에 같은 라벨을 적용해 이미지의 거래 의도를 명확히 전달',
          '회원가입 전 도감을 사용할 수 있게 진입 순서를 바꾸고 자체 테스트 흐름을 5~6단계에서 2단계로 축소',
        ],
        links: [
          { label: '서비스', href: 'https://ddibu-chakchak.vercel.app' },
          { label: '개발 회고', href: '/blog/chakchak-build-retrospective' },
        ],
      },
      {
        title: '주니어 개발자 멘토링',
        role: '인프런·오픈채팅',
        achievements: [
          '누적 100회 이상 취업준비생과 주니어 개발자의 커리어 멘토링 진행',
          '이력서·포트폴리오에서 경험과 기술적 판단을 설명하는 방식에 피드백 제공',
          '기술 문제 해결과 학습 방향을 함께 검토하며 지식과 경험 공유',
        ],
      },
    ],
  },
  {
    company: 'AI 활용',
    roleLines: ['작업 설계·검증·지식 관리'],
    projects: [
      {
        title: 'AI 에이전트 Skills',
        role: '공개 저장소 관리',
        achievements: [
          '계획·검증·Git 전달·인계를 재사용 가능한 Skill로 정리하고 Codex와 Claude Code에서 활용',
          '반복 업무를 관찰해 지침·스크립트·자동화 중 적절한 실행 방식을 선택하는 기준 정리',
          '작업 목표·성공 조건·권한 범위를 명시하고 코드·로그·테스트 증거로 완료를 판단하는 흐름 개선',
        ],
        links: [
          { label: 'GitHub', href: 'https://github.com/dev-wooyeon/skills' },
          { label: '워크플로우 회고', href: '/blog/ai-skills-workflow' },
        ],
      },
      {
        title: 'LLM Wiki',
        role: '지식의 근거와 최신성 관리',
        achievements: [
          '원문·초안·검증된 지식을 나눠 모델의 추정이 확정된 지식으로 쌓이는 문제에 대응',
          '출처·최신성·기존 문서와의 충돌을 확인한 뒤 재사용할 지식으로 승격하는 절차 설계',
          'Markdown 기반 지식 저장소를 만들며 필요한 문맥을 찾아 다음 작업에 연결하는 방법 실험',
        ],
        links: [
          { label: '구축 회고', href: '/blog/llm-wiki-build-retrospective' },
        ],
      },
      {
        title: 'AI와 함께 배우는 방식',
        role: '제품 구현과 회고를 통한 학습',
        achievements: [
          '제품을 직접 구현하며 프롬프트·컨텍스트·도구 실행·검증이 결과 품질에 미치는 영향 관찰',
          '전체 자료를 반복 입력하는 대신 현재 목표에 필요한 코드·로그·결정만 제공하는 방식으로 개선',
          '실패한 시도와 판단 기준을 회고로 남기고 다음 구현과 Skill에 반영하며 역량 축적',
        ],
        links: [
          { label: '활용 회고', href: '/blog/ai-workflow-after-100m-tokens' },
        ],
      },
    ],
  },
];

export const resumeCapabilities: ResumeCapability[] = [
  {
    label: '서버 시스템',
    values: ['Java', 'Spring Boot', 'JPA'],
  },
  {
    label: '데이터 플랫폼',
    values: ['MySQL', 'Kafka', 'Flink', 'ClickHouse'],
  },
  {
    label: '운영 자동화',
    values: ['AWS', 'Grafana', 'AI tooling'],
  },
];

export const workingPrinciples: WorkingPrinciple[] = [
  {
    title: '반복은 없애기 전에 분류합니다',
    description:
      '필요한 반복과 사람이 반복하면 위험한 절차를 구분한 뒤, 장애와 비용으로 이어지는 반복을 시스템 안으로 옮깁니다.',
  },
  {
    title: '기능보다 먼저 데이터 흐름을 봅니다',
    description:
      'API나 화면 단위로 문제를 닫기보다 데이터가 어디서 생기고, 어떤 기준으로 이동하며, 누가 믿고 쓰는지부터 확인합니다.',
  },
  {
    title: '운영자가 믿을 수 있는 기준으로 닫습니다',
    description:
      '구현이 끝났다는 말보다 운영자가 다시 확인하지 않아도 되는 상태, 장애 신호를 빠르게 구분할 수 있는 상태를 더 중요하게 봅니다.',
  },
];

export const experiences: Experience[] = [
  {
    company: '모노리스',
    role: '백엔드 엔지니어 • IoT팀',
    period: '2023.04 - 재직 중',
    summary:
      '신개념 테마파크 9.81파크를 운영하는 B2C 환경에서 하드웨어 데이터를 주로 다루는 IoT 시스템을 담당했습니다. 운영 데이터 흐름을 정리하고 레거시 시스템의 비용과 확장 한계를 줄이는 구조 개선을 수행했습니다.',
    highlights: [
      '운영 DB 수작업 분석에 의존하던 구조를 CDC 기반 분석 파이프라인으로 전환',
      '레거시 IoT 시스템의 운영 비용과 변경 영향 범위를 줄이는 구조 개선',
      '신규 파크와 서비스 확장을 고려한 글로벌 IoT 플랫폼 재설계',
    ],
    projects: [
      {
        title: '데이터 분석 파이프라인 자동화',
        description:
          '운영 DB 수작업 분석에 의존하던 구조를 CDC 기반 분석 파이프라인으로 전환해 반복 요청을 즉시 조회 가능한 분석 환경으로 바꿨습니다.',
        stages: [
          {
            key: 'problem',
            label: '문제 정의',
            detail: [
              '분석 요청이 반복될 때마다 운영 DB를 직접 조회하고 파일을 가공·검증해야 했습니다. 데이터를 뽑는 시간보다 결과를 다시 확인하는 시간이 더 오래 걸렸고, 조건 변경에 따른 재요청도 반복됐습니다.',
            ],
          },
          {
            key: 'decision',
            label: '의사결정',
            detail: [
              '문제를 쿼리 작성 업무가 아니라 데이터 흐름 부재로 재정의했습니다. 반복 분석 패턴을 재사용할 수 있도록 Aurora RDB → AWS DMS → S3 → Glue → Athena 기반 구조를 선택했습니다.',
            ],
          },
          {
            key: 'implementation',
            label: '구현',
            detail: [
              'Append-only 방식으로 CDC 데이터를 적재하고 Glue Catalog 기반 스타 스키마를 구성했습니다. Glue 단계의 데이터 품질 검증을 함께 적용해 분석 데이터의 신뢰성과 재사용성을 확보했습니다.',
            ],
          },
          {
            key: 'result',
            label: '성과',
            detail: [
              '분석 리드타임을 1~2시간에서 즉시 조회 가능한 수준으로 단축했습니다. 반복 분석 요청을 Athena 조회 계층으로 옮겨, 개발자가 운영 DB에서 매번 추출하지 않아도 되는 구조로 바꿨습니다.',
            ],
          },
        ],
        links: [
          {
            label: '회고',
            href: '/blog/data-analysis-pipeline-poc',
            external: true,
          },
        ],
      },
      {
        title: '글로벌 IoT 플랫폼 재설계',
        description:
          '제주 9.81파크의 IoT 플랫폼을 도메인 중심으로 재설계해 신규 파크와 서비스 확장이 가능한 기반을 만들었습니다.',
        stages: [
          {
            key: 'problem',
            label: '문제 정의',
            detail: [
              '기존 구조는 특정 파크 정책과 기능이 강하게 결합돼 기능 추가 시마다 시스템 전반의 영향 범위를 함께 확인해야 했습니다. 검증 범위가 커지고 확장 시 장애 리스크와 개발 비용이 함께 증가했습니다.',
            ],
          },
          {
            key: 'decision',
            label: '의사결정',
            detail: [
              '문제의 본질을 서비스 중심 설계가 아닌 데이터 흐름 중심 설계 부재로 봤습니다. 파일이 많아지는 단기 비용보다 장기적으로 변경 범위를 예측할 수 있는 구조를 우선해 도메인 경계와 Hexagonal Architecture를 채택했습니다.',
            ],
          },
          {
            key: 'implementation',
            label: '구현',
            detail: [
              '메타데이터·상태·기록·로그·제어의 도메인 경계를 재정의하고 외부 의존성을 분리했습니다. 애플리케이션 간 직접 호출을 줄이며 유스케이스 단위의 버티컬 슬라이스 구조를 도입했습니다.',
            ],
          },
          {
            key: 'extension',
            label: '전환 전략',
            detail: [
              '기존 시스템과의 호환성을 유지하는 점진적 전환 전략으로 도입 리스크를 관리했습니다.',
            ],
          },
          {
            key: 'result',
            label: '성과',
            detail: [
              '변경 범위를 도메인 단위로 예측할 수 있게 정리했습니다. 신규 파크 대응은 설정 중심으로 확장할 수 있게 만들고, 기존 시스템은 중단 없이 점진적으로 전환하는 방향을 잡았습니다.',
            ],
          },
        ],
        links: [
          {
            label: '회고',
            href: '/blog/platform-system-review',
            external: true,
          },
        ],
      },
      {
        title: '에러 로그 분석 자동화',
        description:
          'Grafana, GitHub MCP, Codex CLI를 연동해 반복적인 에러 로그 분석 흐름을 긴급도 리포트로 전환.',
        stages: [
          {
            key: 'problem',
            label: '문제 정의',
            detail: [
              '많은 알림이 하나의 메신저 채널로 쏟아지는 환경에서 실제 시스템에 영향을 주는 에러를 빠르게 구분하기 어려웠습니다. 에러가 발생할 때마다 Grafana 로그 조회, TraceId 추적, 애플리케이션 역할 확인, 소스 코드 확인이 반복됐습니다.',
            ],
          },
          {
            key: 'decision',
            label: '의사결정',
            detail: [
              'Grafana 로그 조회, TraceId 추적, 애플리케이션 역할 확인, 소스 코드 확인이 반복되는 흐름을 AI 에이전트가 수행할 수 있는 단위로 분해했습니다.',
            ],
          },
          {
            key: 'implementation',
            label: '구현',
            detail: [
              '1분 주기로 에러 Trace를 수집하고 애플리케이션명, 오류 메시지, API 경로, 관측 내용, 동일 사건 발생 횟수, 소요 시간, 소스 코드 링크를 바탕으로 긴급도를 분류한 리포트를 생성했습니다.',
            ],
          },
          {
            key: 'result',
            label: '성과',
            detail: [
              '반복 확인하던 로그, TraceId, API 경로, 코드 링크를 하나의 리포트로 묶어 대응 우선순위 판단에 필요한 정보를 줄였습니다.',
            ],
          },
        ],
      },
    ],
  },
  {
    company: '엑심베이',
    role: '소프트웨어 개발자 • PG플랫폼팀',
    period: '2019.12 - 2023.03',
    summary:
      'B2B 결제플랫폼 뒷단에서 월 평균 백만 건 이상 규모의 정산·대사 시스템을 담당했습니다. 거래·정산·송금 데이터의 기준을 명확히 하고 운영 효율을 높이는 백오피스 개선을 수행했습니다.',
    highlights: [
      '지급대행 Open API 신규 서비스 구축',
      '반기별 영중소 차액정산 자동화',
      '백오피스 성능 튜닝과 운영 효율 개선',
    ],
    projects: [
      {
        title: '지급대행 서비스 신규 구축',
        description:
          '오픈마켓 거래를 셀러 정산과 송금까지 연결하는 지급대행 Open API 서비스를 설계하고, 거래·정산·송금 책임을 분리한 구조로 안정적인 확장 기반을 만들었습니다.',
        stages: [
          {
            key: 'problem',
            label: '문제 정의',
            detail: [
              '오픈마켓 사업자가 하위 셀러에게 판매 대금을 지급하는 신규 서비스가 필요했습니다. 외부 고객사 연동과 신규 서비스 구축이 동시에 요구돼 초기 설계 단계부터 안정성과 확장성을 함께 고려해야 했습니다.',
            ],
          },
          {
            key: 'decision',
            label: '의사결정',
            detail: [
              '거래, 정산, 송금 책임이 혼재되면 기능 확장 시 복잡도가 커질 수 있다고 판단했습니다. 도메인 기준으로 경계를 나누고 명시적 인터페이스로 통신하도록 설계했습니다.',
            ],
          },
          {
            key: 'implementation',
            label: '구현',
            detail: [
              '기획 단계부터 참여해 핵심 기능 우선 구현 범위를 정리했습니다. 3인 팀 PL로 일정과 우선순위를 관리하며 30개+ 테이블을 재설계하고 지급대행 핵심 API 19개를 개발했습니다.',
              'JPA, QueryDSL, 테스트 코드 등 개발 표준을 도입하고 팀 내 스터디와 기획·외부 고객사 커뮤니케이션을 주도했습니다.',
            ],
          },
          {
            key: 'verification',
            label: '검증',
            detail: [
              '핵심 로직 테스트 100개+와 CI 자동 검증을 도입해 변경 영향 범위를 사전에 확인했습니다.',
            ],
          },
          {
            key: 'result',
            label: '성과',
            detail: [
              '기능 확장과 서비스 성장에 대응할 수 있는 도메인 단위 변경 통제 구조를 확보했습니다. 초기 고객사 연동 구간에서 핵심 거래·정산 흐름이 중단 없이 운영되도록 검증 범위와 변경 통제를 관리했습니다.',
            ],
          },
        ],
        links: [
          {
            label: '회고',
            href: '/blog/payment-system-design',
            external: true,
          },
        ],
      },
      {
        title: '영중소 구간변경 차액정산 자동화',
        description:
          '반기별 영중소 구간 변경 데이터를 수작업으로 처리하던 정산 프로세스를 자동화하고, 과거 거래까지 소급 정산 가능한 구조를 설계했습니다.',
        stages: [
          {
            key: 'problem',
            label: '문제 정의',
            detail: [
              '반기마다 400만 건 이상의 국내 사업자 데이터를 기준으로 영세·중소·일반 사업자 구간을 다시 반영해야 했습니다. 기존에는 정산 담당자가 직접 비교·검증하는 수작업 구조였고, 과거 거래 소급 적용까지 함께 처리해야 해 누락과 정산 오류 리스크가 반복됐습니다.',
            ],
          },
          {
            key: 'decision',
            label: '의사결정',
            detail: [
              '문제를 단순 대량 데이터 처리 이슈가 아니라 정책 변경 이력을 시스템이 기억하지 못하는 구조적 문제로 재정의했습니다. 원천 데이터 전체 저장, 반기 스냅샷, 가맹점별 구간 변경 이력 모델을 선택했습니다.',
            ],
          },
          {
            key: 'implementation',
            label: '구현',
            detail: [
              'Spring Batch 청크 처리와 Python/Pandas 기반 전처리를 함께 활용하고, SQL upsert 스크립트 생성 방식으로 400만 건 이상 데이터를 반복 처리할 수 있도록 구성했습니다.',
            ],
          },
          {
            key: 'result',
            label: '성과',
            detail: [
              '반기 정산 수작업을 자동화해 반복 업무를 제거하고 장시간 소요되던 작업을 1일 내 처리 가능한 수준으로 개선했습니다. 비교 검증 리스크를 낮추고 이후 정산에도 활용할 수 있는 기준 데이터를 정리했습니다.',
            ],
          },
        ],
        links: [
          {
            label: '회고',
            href: '/blog/settlement-automation',
            external: true,
          },
        ],
      },
      {
        title: '운영 자동화 및 백오피스 시스템 개선',
        description:
          '운영팀이 기다리는 시간을 줄이고 판단에 집중할 수 있도록 백오피스 성능 개선·자동화·모니터링 체계를 재구성.',
        stages: [
          {
            key: 'problem',
            label: '문제 정의',
            detail: [
              '핵심 조회 화면 로딩이 15초+로 길고 반복 수동 작업이 누적됐으며, 단일 알림 채널로 장애 신호 누락이 발생했습니다.',
            ],
          },
          {
            key: 'decision',
            label: '의사결정',
            detail: [
              '운영 요청 단건 대응 대신 운영 흐름을 기준으로 자동화 우선, 자주 쓰는 화면 성능 우선, 알림 중요도 분리 전략을 수립했습니다.',
            ],
          },
          {
            key: 'implementation',
            label: '구현',
            detail: [
              'EXPLAIN 기반으로 병목 쿼리를 개선하고 복합 인덱스 적용, N+1 제거, 페이지네이션 개선과 자동화 과제 50건+를 수행했습니다.',
            ],
          },
          {
            key: 'result',
            label: '성과',
            detail: [
              '주요 조회 응답을 15,000ms → 2,000ms로 단축하고 운영팀 반복 업무를 주당 4시간 이상 줄였습니다.',
            ],
          },
          {
            key: 'extension',
            label: '모니터링',
            detail: [
              '긴급/일반 알림 채널을 분리해 장애 인지와 대응 시간을 5분 이내로 단축했습니다.',
            ],
          },
        ],
        links: [
          {
            label: '회고',
            href: '/blog/operation-automation',
            external: true,
          },
        ],
      },
    ],
  },
];

export const personalProjects: PersonalProject[] = [
  {
    title: '개인 금융 데이터 분석 플랫폼',
    role: '데이터 엔지니어링',
    period: '2026.01 - 2026.02',
    description:
      '1억 건 금융 거래 데이터를 단일 노드에서 신뢰성 있게 처리하기 위해 성능·정합성·운영성을 함께 검증한 레이크하우스 프로젝트.',
    stages: [
      {
        key: 'problem',
        label: '문제 정의',
        detail: [
          '데이터가 커질수록 처리 시간이 급증했고, 차원 변경 이력이 소실되면 과거 분석 결과의 신뢰도가 흔들리는 문제가 있었습니다.',
        ],
      },
      {
        key: 'decision',
        label: '의사결정',
        detail: [
          '재처리 비용과 분석 신뢰도의 균형을 기준으로 Medallion + Star Schema를 채택하고, 차원은 SCD Type 2, Fact는 증분 MERGE 전략으로 분리했습니다.',
        ],
      },
      {
        key: 'implementation',
        label: '구현',
        detail: [
          'Bronze/Silver/Gold 계층 파이프라인과 레이어별 품질 검증을 구축하고, 대용량 벤치마크 모드를 분리해 실험 재현성을 확보했습니다.',
        ],
      },
      {
        key: 'verification',
        label: '검증',
        detail: [
          '레이어별 품질 체크와 100M 성능 실험을 반복해 정합성 훼손 없이 확장되는지 검증했습니다.',
        ],
      },
      {
        key: 'result',
        label: '성과',
        detail: [
          '처리 시간을 `686.5초 → 24.65초`까지 단축하고, 병목 원인(CPU·I/O·엔진 초기화)을 분리해 확장 의사결정 근거를 확보했습니다.',
        ],
      },
      {
        key: 'extension',
        label: '확장 전략',
        detail: [
          'Spark와 DuckDB의 엔진 선택 기준, 압축/비압축 I/O 트레이드오프, 운영 모드와 실험 모드 분리 전략을 정리했습니다.',
        ],
      },
    ],
    links: [
      {
        label: '코드 저장소',
        href: 'https://github.com/dev-wooyeon/demo-finance-engine',
        external: true,
      },
    ],
  },
  {
    title: '실시간 CTR 분석 파이프라인 구축',
    role: '데이터 엔지니어링',
    period: '2025.11 - 2025.12',
    description:
      'Kafka, Apache Flink, ClickHouse 기반으로 impression/click 이벤트를 실시간 CTR로 집계하고 초기 다중 싱크 구조의 병목을 ClickHouse Materialized View 중심 구조로 재설계한 개인 데이터 엔지니어링 프로젝트.',
    stages: [
      {
        key: 'problem',
        label: '문제 정의',
        detail: [
          '1BRC를 통해 배치 처리에 대한 기술적 갈증은 일부 해소했지만 스트리밍 처리의 정확성과 운영성은 직접 검증할 필요가 있었습니다.',
          'CTR 집계는 impression과 click 이벤트가 순서대로 도착하지 않고 지연될 수 있어, 이벤트 시간 기준 집계와 지연 이벤트 처리 정책이 함께 필요한 문제였습니다.',
        ],
      },
      {
        key: 'decision',
        label: '의사결정',
        detail: [
          '초기에는 Kafka → Flink → Redis/ClickHouse/DuckDB → FastAPI 구조로 집계, 저장, 조회 책임을 분리했습니다. 이후 Redis/API 계층의 리소스 사용과 직렬화·네트워크 오버헤드, 스키마 변경 비용을 확인하고 ClickHouse 중심 구조로 단순화했습니다.',
        ],
      },
      {
        key: 'implementation',
        label: '구현',
        detail: [
          'Kafka → Flink 10초 tumbling window, event time 처리, 지연 이벤트 허용, DLQ, 설정 검증, 종료 처리 흐름을 구성했습니다.',
          'Flink는 ClickHouse 원본 테이블에만 기록하고 Materialized View가 최신 상태 조회와 집계 조회를 담당하도록 서빙 구조를 단순화했습니다.',
        ],
      },
      {
        key: 'verification',
        label: '검증',
        detail: [
          'checkpoint/restart 전략과 지연 이벤트 처리 시나리오를 점검해 중복·누락 리스크를 제어했습니다.',
        ],
      },
      {
        key: 'result',
        label: '성과',
        detail: [
          '초기 다중 싱크 구조의 오버헤드를 확인한 뒤 ClickHouse 원본 테이블과 Materialized View 중심으로 단순화했습니다.',
          '기능 구현 이후 checkpoint/restart, 지연 이벤트, DLQ, ClickHouse 서빙 구조까지 검증 범위에 포함했습니다.',
        ],
      },
      {
        key: 'extension',
        label: '확장 전략',
        detail: [
          '정확도와 지연시간의 균형점, DLQ 운영 정책, 단일 저장소 전략의 장애/확장 트레이드오프를 기준으로 정리했습니다.',
        ],
      },
    ],
    links: [
      {
        label: '코드 저장소',
        href: 'https://github.com/dev-wooyeon/ctr-pipeline',
        external: true,
      },
      {
        label: '시스템 구축기',
        href: '/blog/ctr-pipeline',
        external: true,
      },
      {
        label: '성능개선기',
        href: '/blog/macbook-air-m1-life',
        external: true,
      },
    ],
  },
];

export const education: Education[] = [
  {
    school: '학점은행제',
    degree: '학사',
    major: '컴퓨터공학과',
    period: '2025.03 - 2026.02',
    status: '졸업',
  },
  {
    school: '비트캠프',
    degree: '수료',
    major: '118기, 소프트웨어 엔지니어링',
    period: '2019.03 - 2019.08',
    status: '수료',
  },
  {
    school: '수원과학대학교',
    degree: '전문학사',
    major: '컴퓨터정보과',
    period: '2015.03 - 2019.02',
    status: '졸업',
  },
];

export const activities: Activity[] = [
  {
    organization: '유쾌한 스프링방 스터디 6기',
    title: '그룹 스터디',
    period: '2025.11 - 진행 중',
    description: [
      '페어 프로그래밍을 통해 기술적 의사결정 과정을 공유하고 코드 수준의 협업 방식을 훈련',
      '기업 분석과 퍼스널 브랜딩 미션을 통해 비즈니스 가치를 이해하는 엔지니어링 관점 정리',
      '정기 회고를 통해 학습 내용과 프로젝트 의사결정 기준을 문서화',
    ],
  },
  {
    organization: '인프런',
    title: '멘토링 활동',
    period: '2023.12 - 진행 중',
    description: [
      '누적 100회 이상의 개발자 커리어 멘토링 진행',
      '취업준비생 및 주니어 개발자들의 이력서 및 포트폴리오 첨삭을 통한 서류 합격률 개선 지원',
      '기술적 문제 해결(Troubleshooting) 및 학습 방향성에 대한 객관적 조언 제공',
      '결제·정산·플랫폼 재설계·데이터 파이프라인 주제의 회고를 작성하고 스터디/리뷰에 활용',
    ],
  },
  {
    organization: '캡스톤 디자인 작품전',
    title: '최우수상',
    period: '2018.11',
    description: [
      'F학점 피하기 미니게임의 아이디어 기획, 게임 규칙 설계, 구현을 담당',
      '작품전 발표와 시연을 맡아 문제의식, 구현 방식, 결과물을 설명',
    ],
  },
  {
    organization: '대한해동검도협회',
    title: '해동검도 리더십 경험',
    period: '2012.01 - 2014.12',
    description: [
      '10년간 해동검도를 수련하며 유단자 4단 취득 및 세계대회 본선 진출',
      '3단 취득 이후 모범 역할로 관원 지도와 훈련 보조 수행',
      '수백, 수천 번의 반복 수련을 통해 필요한 반복의 가치와 불필요한 반복의 비용을 함께 체득',
    ],
  },
  {
    organization: '1군 사령부 예하부대 11정보통신단',
    title: '대한민국 육군',
    period: '2016.05 - 2018.02',
    description: ['병장 만기제대'],
  },
];

export const certifications: Certification[] = [
  {
    name: 'SQLD',
    issuer: '한국데이터산업진흥원',
    date: '2023.07',
  },
  {
    name: '정보처리산업기사',
    issuer: '한국산업인력공단',
    date: '2022.06',
  },
  {
    name: 'ITQ OA Master',
    issuer: '한국생산성본부',
    date: '2019.02',
  },
  {
    name: '유단증 4단',
    issuer: '대한해동검도협회',
    date: '2013.02',
  },
];
