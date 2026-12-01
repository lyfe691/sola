/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 */
import type { Translation } from "./en";

export const ko = {
  seo: {
    home: {
      description:
        "취리히에 본사를 둔 소프트웨어 개발자로, 인프라, ID 및 인터페이스 전반에 걸쳐 확장 가능하고 빠르며 신중하게 설계된 시스템에 중점을 두고 있습니다.",
    },
    about: {
      description:
        "Yanis Sebastian Zürcher — {age}세, 취리히. 풀스택 개발자. 경력, GitHub 활동, 일하는 방식.",
    },
    projects: {
      description:
        "풀 스택, 프런트엔드, 백엔드, 도구 전반에 걸쳐 선별된 내 프로젝트 모음입니다.",
    },
    skills: {
      description:
        "React와 TypeScript부터 Spring Boot와 Docker까지 제가 사용하는 기술과 도구입니다.",
    },
    experience: {
      description:
        "nadlo와 Gesundheitswelt Zollikerberg에서의 인턴십, 프리랜서 웹사이트 작업, 그리고 2027년 애플리케이션 개발 EFZ로 마무리되는 WISS 과정입니다.",
    },
    contact: {
      description: "프로젝트, 협업 또는 기회에 대해 문의하세요.",
    },
    services: {
      description:
        "웹사이트, 웹 앱, 그리고 그 뒤의 백엔드를 취리히에서 만듭니다.",
    },
    privacy: {
      description:
        "sola.ysz.life가 처리하는 정보와 그 정보를 받는 곳: 호스팅, 분석, 문의 양식, 제3자 요청, 브라우저 저장소, 그리고 귀하의 권리.",
    },
    notFound: {
      description: "요청한 리소스를 찾을 수 없습니다.",
    },
    certifications: {
      description: "확인 링크가 포함된 인증 및 자격 증명입니다.",
    },
    changelog: {
      description: "sola의 git log — GitHub 기록의 커밋, 파일 트리, 패치.",
    },
  },
  certifications: {
    title: "인증",
    subtitle:
      "수료한 과정과 합격한 시험입니다. 인증서를 열면 전체 내용을 볼 수 있습니다.",
    certificateAlt: "{title}, {issuer} 발급",
    empty: "아직 공개된 인증이 없습니다.",
    verify: "확인",
    expired: "만료됨",
    credentialId: "자격 증명 ID",
    expires: "만료",
    viewPdf: "PDF 보기",
  },
  common: {
    home: "홈",
    present: "현재",
    overview: "개요",
    a11y: {
      openMenu: "메뉴 열기",
      closeMenu: "메뉴 닫기",
      contactTopics: "문의 내용 선택",
      primaryNav: "기본 내비게이션",
      toggleLanguage: "언어 전환",
      toggleTheme: "테마 전환",
      commandPalette: "명령 팔레트",
      commandPaletteHint: "명령 검색…",
      scrollToTop: "맨 위로",
      terminal: "터미널",
      browserBack: "뒤로",
      browserForward: "앞으로",
      browserReload: "새로고침",
      browserWindow: "{url} 페이지를 보여 주는 브라우저 창",
      browserPages: "페이지",
      codeSteps: "코드 단계",
    },
    menu: {
      appearance: "모양",
      themes: "테마",
      customThemes: "맞춤 테마",
      background: "배경",
    },
    diff: {
      showDiff: "Git diff 표시",
      exit: "Git diff 숨기기",
      hint: "현재 페이지를 변경한 마지막 커밋을 표시합니다.",
      deployed: "이 배포가 빌드된 커밋입니다.",
      noChanges: "이 페이지에 기록된 변경사항이 없습니다.",
      viewOnGitHub: "GitHub에서 보기",
      error: "차이점을 로드할 수 없습니다.",
      retry: "다시 시도하세요",
      unavailable: "이 파일에는 텍스트 차이점이 없습니다.",
      truncated: "잘림 — GitHub에서 전체 차이점을 확인하세요.",
      file: "파일",
      files: "파일",
      filesNav: "이 커밋의 파일",
    },
    backgroundHints: {
      section: "일부 배경은 어두운 모드에서 훨씬 더 좋아 보입니다.",
    },
    callout: {
      title: "당신의 것으로 만드세요",
      content:
        "테마 {themes}가지와 애니메이션 배경 {backgrounds}가지를 이 메뉴에서 고를 수 있습니다.",
      open: "살펴보기",
      done: "알았어요",
    },
    none: "없음",
    search: "검색",
    searchSite: "사이트 검색…",
    searchProjects: "프로젝트 검색…",
    copied: "복사되었습니다.",
    copyCode: "코드 복사",
    copyFailed: "코드를 복사할 수 없습니다.",
    wrapLines: "줄 바꿈",
    command: {
      placeholder: "사이트 검색 또는 명령 실행…",
      scopedPlaceholder: "검색…",
      noResultsFor: "“{query}”에 대한 결과가 없습니다",
      noResultsHint: "프로젝트, 기술 또는 페이지 이름으로 찾아보세요.",
      groups: {
        navigation: "탐색",
        theme: "테마",
        language: "언어",
        background: "배경",
        sections: "프로젝트 세부정보",
      },
      footer: {
        navigate: "탐색",
        select: "선택",
        close: "닫기",
      },
    },
    techStack: "기술 스택",
    links: "링크",
    chromeStore: "Chrome Store",
    visitSite: "사이트 방문",
    sourceCode: "소스 코드",
    sourcePrivate: "소스 코드는 비공개입니다.",
    linkPrivate: "라이브 앱은 비공개입니다.",
    demo: "Demo",
    moreProjects: "더 많은 프로젝트",
    onThisPage: "목차",
    onlyInEnglish: "이 글은 현재 영어로만 제공됩니다.",
    linkToSection: "섹션 링크: {title}",
    close: "닫기",
    expandImage: "이미지 확대",
    expandImageNamed: "이미지 확대: {alt}",
    expandedImage: "확대된 이미지",
    previousImage: "이전 이미지",
    nextImage: "다음 이미지",
    imageOf: "이미지 {current} / {total}",
    expandVideo: "동영상 확대",
    expandVideoNamed: "동영상 확대: {alt}",
    play: "재생",
    pause: "일시정지",
    videoPosition: "재생 위치",
    moreOnGithub: "GitHub에서 더 보기",
    view: "보기",
    update: {
      title: "사이트가 업데이트되었습니다",
      description: "새로운 내용을 보려면 페이지를 새로 고치세요.",
      later: "나중에",
      refresh: "새로 고침",
      dismiss: "닫기",
    },
  },
  feed: {
    recentActivity: "최근 활동",
    lastEvents: "지난 {count}개 이벤트",
    noActivity: "최근 활동 없음",
    loadError: "최근 활동을 불러오지 못했습니다",
    checkBack: "나중에 다시 업데이트를 확인하세요.",
    moreSuffix: "더",
    commit: "커밋 {count}개",
    commits: "커밋 {count}개",
  },
  nav: {
    viewAll: "모두 보기",
    about: "소개",
    experience: "경력",
    projects: "프로젝트",
    skills: "기술",
    contact: "문의",
    services: "서비스",
  },
  i18n: {
    detectedNote: "감지됨: {lang}",
  },
  index: {
    greeting: "안녕하세요, 저는 ",
    description1: "스위스 취리히에 거주하는 {age}세 소프트웨어 개발자입니다.",
    description2:
      "저는 확장 가능하고 빠르며 신중하게 설계된 시스템을 구축합니다.",
    description3: "인프라, ID, 인터페이스 전반에 걸쳐 작업합니다.",
    description4: "구조, 명확성, 정확성에 중점을 둡니다.",
    nameSwitch: "이름 전환",
    currentlyWorkingOn: "현재 {projects} 작업 중",
    currentProjects: "진행 중인 프로젝트",
    contactMe: "저에게 문의하기",
    viewProjects: "프로젝트 보기",
  },
  experience: {
    title: "경력",
    subtitle:
      "두 번의 인턴십, 틈틈이 만든 프리랜서 웹사이트, 그리고 그 인턴십이 속한 4년제 WISS 과정입니다.",
    sections: {
      work: "경력",
      education: "교육",
    },
    chips: {
      onsite: "현장",
      remote: "원격",
      hybrid: "하이브리드",
      internship: "인턴십",
      full_time: "풀타임",
      part_time: "파트타임",
      contract: "계약",
      freelance: "프리랜서",
    },

    nadlo: {
      role: "풀스택 소프트웨어 개발자",
      company: "nadlo",
      location: "바덴, 스위스",
      description:
        "nadlo는 바덴에 있는 웹 에이전시입니다. 이곳에서 nadlo의 자체 제품과 클라이언트 프로젝트를 만듭니다. 이 인턴십은 WISS 과정의 실무 부분이며 2027년 7월까지 이어집니다.",
      achievements: [
        "nadlo의 자체 제품인 Ura를 설계하고 만들었습니다. React, Capacitor, MapLibre로 작성한 iPhone·Android용 스노모빌 내비게이션 앱과, 앱을 소개하는 Next.js 웹사이트입니다.",
        "한 배송 회사를 위해 배송 차량의 실시간 지도인 Fleetmap을 Next.js, Supabase, MapLibre로 만들었습니다.",
        "클라이언트의 모바일 앱을 위한 게임 서버를 Nakama 위에 Docker와 GitHub Actions로 구축했습니다.",
        "지금은 nadlo의 크리스마스 캠페인을 위한 브라우저 게임을 Next.js, Three.js, Supabase로 만들고 있습니다.",
      ],
    },
    freelance: {
      role: "프리랜서 웹 개발자",
      company: "자영업자",
      location: "취리히, 스위스",
      description:
        "본업 외에 제가 만드는 웹사이트입니다. Next.js와 CMS로 만들어 운영자가 콘텐츠를 직접 편집합니다.",
      achievements: [
        "perspectas.ch: 취리히 근교에 있는 컨설팅·채용 회사의 웹사이트로, Next.js와 Sanity로 만들었습니다. 두 파트너가 모든 글과 이미지를 직접 편집합니다.",
        "worklifesparring.ch: perspectas.ch와 같은 코드베이스로 만든 두 번째 사이트입니다.",
        "Montu: 스위스 산악 투어를 기록하는 사이트로, 클라이언트를 위해 만들었습니다. GPX 파일을 올리면 Mapbox 지형도 위에 경로와 고도 프로필이 그려집니다.",
      ],
    },
    gz: {
      role: "IAM 개발자",
      company: "Gesundheitswelt Zollikerberg",
      location: "촐리커베르크, 스위스",
      description:
        "WISS 과정의 첫 번째 인턴십으로, ID 및 액세스 관리 업무를 했습니다.",
      achievements: [
        "PowerShell과 Python으로 ID 및 액세스 관리 워크플로를 자동화했습니다.",
        "Active Directory를 유지 관리하고 사용자 계정을 프로비저닝했습니다.",
        "IT 인프라 개선 작업에 참여했습니다.",
        "Power Apps 캔버스 앱 생성 및 관리로 Microsoft Applied Skills 자격을 취득했습니다(2025년 10월).",
      ],
    },
    wiss: {
      role: "Informatiker EFZ (애플리케이션 개발)",
      company: "WISS",
      location: "취리히, 스위스",
      description:
        "2027년 여름 애플리케이션 개발 EFZ로 마무리되는 4년 과정입니다. 처음 2년은 2023년 8월부터 2025년 7월까지 전일제 학교 수업이었습니다. 나머지 2년은 인턴십으로, 먼저 Gesundheitswelt Zollikerberg에서 했고 지금은 nadlo에서 하고 있습니다.",
      achievements: [
        "ChatApp: 채팅방이 있는 실시간 채팅으로, 학교 모듈 과제로 Spring Boot, MongoDB, WebSocket을 써서 만들었습니다.",
        "MediaWiki, Nextcloud, Gogs를 나란히 실행하는 Docker Compose 구성으로, 같은 반 친구와 함께 만들고 문서화했습니다.",
        "WISS Forum: React와 TypeScript 프런트엔드, Spring Boot와 MongoDB 백엔드로 이루어진 포럼으로, 학교 모듈 과제로 만들었습니다.",
      ],
    },
    sek: {
      role: "Sek A",
      company: "Lachenzelg",
      location: "취리히, 스위스",
      description: "취리히에서 Sek A 과정으로 다닌 3년간의 중등학교입니다.",
      achievements: ["최종 프로젝트로 Unreal Engine 환경을 만들었습니다."],
    },
  },
  projects: {
    title: "프로젝트",
    viewDetails: "세부정보 보기",
    viewGithub: "코드 보기",
    sortBy: "정렬 기준",
    sortOptions: {
      featured: "추천",
      newest: "최신순",
      oldest: "오래된순",
      name: "이름(A~Z)",
    },
    origin: {
      label: "프로젝트 유형",
      all: "전체",
      personal: "개인",
      work: "업무",
    },
    personalProject: "개인 프로젝트",
    role: {
      nadlo: {
        label: "nadlo에서 제작",
        sourcePrivate: "nadlo에서 제작한 프로젝트라 소스 코드는 비공개입니다.",
      },
      freelance: {
        label: "프리랜서 프로젝트",
        sourcePrivate: "프리랜서 프로젝트라 소스 코드는 비공개입니다.",
      },
    },
    empty: "아직 항목이 없습니다",
    emptyDescription: "이 유형의 프로젝트는 준비되는 대로 여기에 표시됩니다.",
    visitProject: "프로젝트 방문하기",
    list: {
      codeExtractor: {
        title: "웹사이트 코드 추출기",
        tagline: "어떤 웹사이트의 코드든 ZIP 하나로",
        description:
          "Website Code Extractor는 웹사이트의 HTML, CSS, JavaScript, 이미지를 폴더 구조 그대로 ZIP 파일 하나로 내려받는 Chrome·Edge 확장 프로그램입니다. 클릭 한 번이면 되고 설정은 필요 없습니다. Chrome 웹 스토어 사용자 약 7,000명이 쓰고 있으며, 정적 사이트에서 가장 잘 동작합니다.",
        overview:
          "Website Code Extractor는 페이지가 어떻게 만들어졌는지 공부하려고 저장하는, 버튼 하나짜리 Chrome·Edge 확장 프로그램입니다. 내려받은 ZIP은 폴더에서 바로 열립니다. HTML이 참조하는 스타일시트, 스크립트, 이미지가 그 옆에 저장되고 새 경로로 링크되기 때문입니다.",
      },
      applicare: {
        title: "AppliCare",
        tagline: "모든 지원 현황을 한곳에서",
        description:
          "AppliCare는 입사 지원 현황을 관리해 줍니다. 지원 건마다 '지원함'부터 '오퍼'까지의 상태를 기록하고, 기한이 있는 할 일을 연결하고, 성공률과 추이 그래프가 있는 대시보드에서 진행 상황을 확인할 수 있습니다. React, Ant Design, Spring Boot, MongoDB로 만들었습니다.",
        overview:
          "AppliCare는 React 인터페이스부터 Java API와 그 뒤의 데이터베이스까지, 처음부터 끝까지 제가 만든 입사 지원 트래커입니다. API는 서명된 토큰으로 모든 요청을 해당 사용자와 묶기 때문에, 각 계정은 자기 지원과 할 일만 볼 수 있습니다.",
      },
      osint: {
        title: "OSINT 웹사이트",
        tagline: "조사 감각을 날카롭게",
        description:
          "OSINT Exercises는 공개된 출처에서 정보를 찾아내는 오픈소스 인텔리전스(OSINT)를 연습하는 사이트입니다. 각 연습에는 배경 설명과 여러 과제가 있고 난이도는 쉬움부터 전문가까지이며, 누구나 사이트를 통해 새 연습을 제출할 수 있습니다.",
      },
      chatapp: {
        title: "ChatApp",
        tagline: "Spring Boot 기반 실시간 채팅방",
        description:
          "ChatApp은 실시간 채팅 플랫폼입니다. 계정을 만들고 이메일을 인증하면 직접 만들거나 참여한 방에서 대화할 수 있습니다. 메시지는 WebSocket으로 오가고, 그 뒤에는 Spring Boot와 MongoDB가 있습니다. 학교 모듈 과제로 만들었습니다.",
      },
      vmDetector: {
        title: "가상 머신 탐지기",
        tagline: "가상 머신에서 실행 중인지 감지",
        description:
          "자신이 가상 머신 안에서 실행 중인지 알려 주는 작은 Java 도구입니다. BIOS, CPU, 네트워크 카드의 MAC 주소, Windows 레지스트리를 확인해 하이퍼바이저가 남기는 흔적을 찾습니다.",
      },
      viewCounter: {
        title: "조회수 카운터",
        tagline: "Redis 기반 페이지 조회수 카운터",
        description:
          "페이지 조회수 카운터입니다. 홈 페이지를 방문할 때마다 1씩 늘고, 값은 Redis에 저장되어 재시작해도 유지됩니다. Java 웹 앱에서 Redis를 어떻게 쓰는지 배우기 위한 작은 Spring Boot 프로젝트입니다.",
      },
      dockerService: {
        title: "Docker 서비스 배포",
        tagline: "Compose로 MediaWiki, Nextcloud, Gogs 배포",
        description:
          "MediaWiki, Nextcloud, Gogs를 나란히 실행하는 Docker Compose 구성입니다. 데이터는 영구 저장되고 Portainer로 모니터링합니다. Benicio Von Felten과 함께 만들고 문서화한 학교 프로젝트입니다.",
      },
      phishing: {
        title: "피싱 웹사이트 튜토리얼",
        tagline: "피싱 페이지의 작동 원리 배우기",
        description:
          "피싱 페이지가 어떻게 만들어지는지 단계별로 살펴보고, 실제로 마주쳤을 때 알아볼 수 있도록 쓴 튜토리얼입니다. 교육 목적으로만 제공됩니다.",
      },
      otw: {
        title: "OverTheWire 가이드",
        tagline: "Bandit, 레벨 0부터 14까지",
        description:
          "[OverTheWire의 Bandit](https://overthewire.org/wargames/bandit/) 워게임의 처음 열다섯 레벨, 0부터 14까지를 풀어 가는 가이드입니다. 레벨마다 과제와 풀이를 명령어와 그 출력으로 보여 주고, 개요에서는 각 레벨이 무엇을 다루는지 한 줄로 알려 줍니다.",
      },
      sola: {
        title: "Sola",
        tagline: "React와 TypeScript로 만든 모던 포트폴리오",
        description:
          "Sola는 여러분이 지금 접속하고 있는 제 개인 웹사이트입니다. React, TypeScript 및 Tailwind CSS로 제작되었으며 내 프로젝트, 기술 및 경험을 깔끔하고 현대적인 방식으로 선보이도록 설계되었습니다.",
        overview:
          "Sola는 React, TypeScript, Tailwind CSS로 만든 제 포트폴리오 사이트입니다. 테마는 색상 토큰의 묶음이고, 모든 컴포넌트가 고정된 색 대신 이 토큰을 읽습니다. 그래서 테마를 바꾸면 페이지 뒤에서 움직이는 배경까지 사이트 전체의 색이 한 번에 바뀝니다.",
      },
      kinoa: {
        title: "Kinoa",
        tagline: "무료 스트리밍, 군더더기 없이",
        description:
          "Kinoa는 영화와 시리즈를 위한 무료 스트리밍 사이트입니다. 작품을 열면 같은 페이지에서 바로 재생할 수 있고 계정도 필요 없습니다. 계정을 만들면 공개 @핸들 프로필, 관심 목록, 피드, 메시지, 그리고 호스트의 재생에 맞춰 함께 보는 Watch Together 방을 쓸 수 있습니다. 작품 정보는 TMDB에서 가져오고, 영상은 외부 호스터의 임베드 플레이어에서 재생됩니다.",
        overview:
          "Kinoa는 영화와 시리즈를 무료로 볼 수 있는 사이트로, 플레이어를 중심으로 프로필, 피드, 댓글, 메시지, Watch Together 방 같은 소셜 기능이 붙어 있습니다. 2025년 11월부터 제가 Supabase 기반의 Next.js 앱으로 만들어 왔고, 한 달에 약 40,000명이 이용합니다.",
      },
      self: {
        title: "Self",
        tagline: "Windows를 위해 다시 만든 Neofetch",
        description:
          "Self는 Linux의 Neofetch처럼 시스템 정보를 이미지나 ASCII 아트와 나란히 터미널에 보여 주는 Windows용 도구입니다. PowerShell 명령 하나로 설치되고, 이미지를 컬러 블록이나 점자로 렌더링하며, 테마도 설정할 수 있습니다. Python으로 작성했습니다.",
        overview:
          "Self는 Neofetch의 이미지와 시스템 정보 화면을 Windows PowerShell로 가져옵니다. 2025년 5월에 Python으로 작성했고, PowerShell 명령 하나로 사용자별로 설치되며 짧은 설정 마법사로 구성합니다.",
      },
      taco: {
        title: "Taco",
        tagline: "재사용할 수 있는 템플릿으로 만든 강아지 웹사이트",
        description:
          "Taco는 형의 강아지를 소개하는 웹사이트로, 다시 쓸 수 있는 템플릿으로 만들었습니다. 영어, 스페인어, 일본어 페이지와 자동 언어 감지, 블로그, 갤러리, 연락처 페이지가 있습니다. Next.js, TypeScript, Tailwind CSS로 만들었습니다.",
        overview:
          "Taco는 형의 포메라니안이고, 이 사이트는 Taco의 웹사이트입니다. 같은 종류의 다음 작은 사이트도 같은 코드에서 시작해 새 색과 새 텍스트만 바꿔 넣으면 되도록 구성했습니다.",
      },
      thoughts: {
        title: "Thoughts",
        tagline: "생각, 조각, 그리고 메모",
        description:
          "Thoughts는 이 포트폴리오와 별개로 생각과 단상, 메모를 적어 두는 작은 사이트입니다. 글은 MDX 파일이고, 방명록에는 방문자가 자신의 글을 남길 수 있습니다. [Shu Ding](https://shud.in)의 개인 사이트에서 영감을 받았습니다.",
        overview:
          "Thoughts는 이 포트폴리오와 따로 운영하는 제 글쓰기 사이트로, 꾸밈없는 텍스트 몇 페이지와 누구나 남길 수 있는 방명록으로 이루어져 있습니다. 2025년 8월에 Vercel의 Next.js 앱으로 만들었고, 글은 MDX 파일이며 방명록은 Postgres에 있습니다.",
      },
      magi: {
        title: "magi",
        tagline: "정확함을 우선한 비동기 포트 스캐너",
        description:
          "magi는 Rust로 작성된 빠른 TCP·UDP 포트 스캐너입니다. 일반적인 연결로 스캔하기 때문에 루트 권한이 필요 없고, 실제로 관찰한 것만 보고합니다. 테스트하지 못한 포트는 closed가 아니라 untestable로 표시됩니다. Linux, macOS, Windows에 명령 하나로 설치할 수 있습니다.",
        overview:
          "magi는 TCP와 UDP를 위한 커맨드라인 포트 스캐너로, tokio 위에서 Rust로 작성했습니다. Linux, macOS, Windows용으로 미리 빌드된 릴리스와 magi.ysz.life의 작은 사이트가 있습니다. 스캔의 핵심은 자체 통합 테스트를 갖춘 라이브러리이고, 커맨드라인 도구는 그 위에 얹은 얇은 계층입니다.",
      },
      luma: {
        title: "Luma",
        tagline: "내 키로 어떤 모델과도 대화",
        description:
          "Luma는 주요 AI 모델을 모두 쓸 수 있는 채팅 앱입니다. 본인의 API 키를 등록하면 하나의 대화 안에서 Claude, GPT, Gemini, Grok 등을 오갈 수 있습니다. 이전 메시지를 수정하면 대화가 갈라지고 두 흐름이 모두 유지됩니다. 키는 저장 전에 암호화됩니다.",
        overview:
          "Luma는 사용자 본인의 API 키로 여러 모델 제공업체를 쓰는 웹 채팅 앱으로, Next.js, Vercel AI SDK, Supabase로 만들었습니다. 대화는 메시지 트리로 저장되고, 키는 AES-256-GCM으로 암호화되어 그 키를 쓰는 요청에서만 서버에서 복호화됩니다.",
      },
      perspectas: {
        title: "perspectas.ch",
        tagline: "노란 점 하나를 중심으로 만든 컨설팅 사이트",
        description:
          "취리히 근교의 컨설팅·채용 회사 [perspectas gmbh](https://www.perspectas.ch)의 웹사이트를 Next.js와 Sanity로 다시 만들었습니다. 모든 문구와 이미지가 CMS에 있어서 두 파트너가 직접 변경 사항을 게시합니다. 디자인의 포인트는 하나뿐입니다. 로고의 노란 점이 헤드라인의 마침표 역할도 합니다.",
        overview:
          "perspectas gmbh는 취리히 근교 Wetzikon에 있는 컨설팅·채용 회사로, 두 파트너가 운영합니다. 웹사이트는 독일어로 되어 있고, 두 부류의 독자에게 동시에 말을 겁니다. 인력 문제에 도움이 필요한 기업과, 다음 일자리를 찾는 사람들입니다.",
      },
      ura: {
        title: "Ura",
        tagline: "오프라인에서도 쓰는 핀란드 스노모빌 내비",
        description:
          "Ura는 핀란드를 위한 스노모빌 내비게이션으로, iOS와 Android를 지원합니다. 약 2,900개의 경로와 주유소, 카페, 산장 등 약 3,500곳을 휴대폰에 담아 두기 때문에 신호가 없는 곳에서도 작동합니다. 지금 경로 위에 있는지, 벗어났다면 가장 가까운 경로가 얼마나 떨어져 있는지 알려 줍니다.",
        overview:
          "저는 nadlo에서 Ura를 설계하고 만들었습니다. iPhone과 Android용 라이더 앱, 그리고 앱을 소개하는 웹사이트 ura-app.com입니다. 앱은 React와 TypeScript로 작성했고 Capacitor를 통해 iPhone과 Android 양쪽에서 실행되며, 지도는 MapLibre로 그립니다.",
      },
      montu: {
        title: "Montu",
        tagline: "GPX로 지도와 고도를 그리는 산행 기록",
        description:
          "Montu는 독일어로 쓰인 산행 기록 사이트로, 직접 투어를 쓰고 사진을 찍는 클라이언트를 위해 만들었습니다. GPX 파일을 올리면 페이지가 지형도 위에 경로와 고도 프로필을 그려 줍니다. 투어와 사진, 그 밖의 모든 문구를 CMS에서 편집하므로 새 투어를 올릴 때 개발자가 필요 없습니다.",
        overview:
          "Montu는 여름 횡단 산행부터 스키와 스플릿보드 투어까지 스위스 산악 투어를 독일어로 기록한 사이트입니다. 클라이언트가 직접 투어를 쓰고 사진을 찍습니다. 각 투어 페이지는 그가 쓴 하루의 기록이고, 그대로 따라가 보려는 사람을 위해 경로와 수치, 가는 길과 돌아오는 길이 함께 실려 있습니다.",
      },
      qr: {
        title: "QR",
        tagline: "꾸민 QR 코드를 그 자리에서 스캔 검증",
        description:
          "qr.ysz.life는 브라우저 안에서만 동작하는 QR 코드 생성기입니다. 점과 모서리 스타일을 고르고 그라데이션과 로고를 더한 뒤 PNG, SVG, JPEG, WebP로 내보낼 수 있습니다. 내장된 스캔 테스트가 완성된 코드를 다시 읽어 주기 때문에 인쇄하기 전에 제대로 스캔되는지 확인할 수 있습니다.",
        overview:
          "qr.ysz.life는 꾸민 QR 코드를 위한 생성기입니다. 점 모양, 색과 그라데이션, 가운데에 놓는 로고를 지원합니다. 꾸미기가 코드를 읽지 못하게 만드는 원인이므로, 내보낸 이미지를 디코딩해 여전히 스캔되는지도 확인합니다.",
      },
      vault: {
        title: "Vault",
        tagline: "Keycloak과 FastAPI, realm은 Terraform으로 정의",
        description:
          "Vault는 OpenID Connect를 익히기 위한 로컬 샌드박스입니다. Keycloak이 토큰을 발급하고, FastAPI 서비스가 이를 검증하며, Next.js 프런트엔드가 역할별로 제한된 대시보드를 보여 줍니다. ID 설정이 Terraform으로 선언되어 있어 명령 하나로 전체를 지우고 다시 세울 수 있습니다.",
        overview:
          "Vault는 한 대의 컴퓨터에서 돌아가는 OpenID Connect 샌드박스로, Keycloak과 그 데이터베이스가 Docker에서 실행됩니다. realm부터 데모 사용자까지 Keycloak에 필요한 모든 것이 Terraform으로 작성되어 있어서, terraform apply 한 번으로 ID 구성 전체를 처음부터 다시 만들 수 있습니다.",
      },
      fleetmap: {
        title: "Fleetmap",
        tagline: "차량 GPS를 사무실 화면으로 실시간 전송",
        description:
          "Fleetmap은 배송 차량의 실시간 지도입니다. 각 차량의 휴대폰이 위치를 보내면 사무실 화면에 모든 차량의 움직임이 정류지, ETA, 지연과 함께 표시됩니다. 최근 30일 동안의 운행은 기록된 경로로 다시 재생할 수 있습니다. Next.js, Supabase, MapLibre로 만들었습니다.",
        overview:
          "저는 nadlo에서 스위스의 한 배송 회사를 위해, 사무실 벽에 걸어 둘 화면으로 Fleetmap을 만들었습니다. Supabase 위에서 동작하는 Next.js 앱이며, 지도는 MapLibre로 그리고 도로 경로와 도착 시각은 OSRM이 계산합니다.",
      },
      shipIt: {
        title: "Ship It by Christmas",
        tagline: "작은 에이전시와 보내는 12월, 하루에 문 하나",
        description:
          "Ship It by Christmas는 nadlo의 크리스마스 캠페인으로, 작은 디지털 에이전시를 12월 내내 운영하는 3D 브라우저 게임입니다. 일감을 맡고 팀을 고용하고 더 큰 사무실로 옮겨 가며, 매일 어드벤트 캘린더의 문이 하나씩 열립니다. 사무실은 Three.js로 코드에서 만들어졌습니다. 로그인한 플레이어는 공개 순위표에 오르지만, 점수는 서버가 같은 규칙으로 에이전시의 행동을 다시 재생한 뒤에야 인정됩니다.",
        overview:
          "저는 nadlo에서 에이전시의 2026년 크리스마스 캠페인으로 Ship It by Christmas를 만들었고, 12월 1일 shipit.nadlo.ch에서 공개되었습니다. 사무실을 React Three Fiber로 그리는 Next.js 앱이며, 같은 TypeScript 규칙이 브라우저와 서버에서 함께 돌아갑니다. 서버는 로그인한 플레이어의 행동을 다시 재생한 뒤에야 점수를 순위표에 올립니다.",
      },
      gameServer: {
        title: "게임 서버",
        tagline: "클라이언트 앱을 위한 작은 게임 17개",
        description:
          "클라이언트의 모바일 앱을 위한 게임 서버입니다. 카드 게임과 보드게임부터 퍼즐, 아케이드 고전까지 작은 게임 17개가 있고, 앱은 각 게임을 고유한 주소로 하나씩, 앱의 색상 그대로 엽니다. 그중 16개는 연결 없이도 할 수 있습니다. 순위표와 온라인 대전은 Nakama를 거치고, Nakama는 점수와 열린 방을 CockroachDB에 저장합니다. 게임과 Nakama는 하나의 Docker 이미지로 함께 배포되며, 릴리스마다 GitHub Actions가 이 이미지를 빌드합니다.",
        overview:
          "저는 2026년 5월과 6월에 nadlo에서 클라이언트의 모바일 앱을 위해 이 게임 서버를 만들었습니다. 작은 게임 17개와 그 뒤의 서버입니다. 게임들은 React와 TypeScript로 만든 하나의 앱이고 게임마다 라우트가 하나씩 있으며, 순위표와 온라인 방은 제가 쓴 Lua 모듈 두 개와 함께 Nakama 위에서 돌아갑니다.",
      },
      worklifesparring: {
        title: "worklifesparring.ch",
        tagline: "perspectas.ch와 한 앱에서 돌아가는 커리어 스파링",
        description:
          "worklifesparring.ch는 perspectas gmbh의 커리어 스파링 사이트로, 다음 단계를 정리하려는 경험 많은 전문가와 관리자를 위한 곳입니다. 서비스 소개, 무료 체크인 예약, 그리고 스파링을 거친 사람들이 직접 전하는 이야기가 있습니다. perspectas.ch와 같은 Next.js 앱에서 돌아가며, 요청이 들어온 도메인에 맞는 사이트를 보여 줍니다. 그래서 두 사이트가 빌드 하나, 배포 하나, Sanity 프로젝트 하나를 함께 쓰고, Node.js 사이트를 하나만 포함하는 호스팅 요금제로 충분합니다.",
        overview:
          "worklifesparring.ch는 perspectas gmbh가 커리어 스파링을 제공하는 곳입니다. 다음 단계를 정리하려는 경험 많은 전문가와 관리자가 회사의 두 파트너와 스파링을 합니다. 사이트는 독일어이고, 저는 이미 perspectas.ch를 제공하던 Next.js 앱 안에 이 사이트를 만들었습니다. 그래서 이제 앱 하나가 두 도메인에 응답합니다.",
      },
    },
  },
  skills: {
    title: "기술",
    subtitle: "정기적으로 사용하는 기술과 도구입니다.",
    groups: {
      languages: "언어",
      frontend: "프런트엔드",
      backend: "백엔드",
      infrastructure: "인프라",
      security: "보안",
      tools: "도구",
    },
    levels: {
      1: "학습 중",
      2: "기초",
      3: "익숙함",
      4: "능숙",
      5: "고급",
    },
    usedIn: "{count}개 프로젝트에서 사용",
    usedInOne: "1개 프로젝트에서 사용",
    projectCount: "프로젝트 {count}개",
    projectCountOne: "프로젝트 1개",
    everyProject: "모든 프로젝트",
  },
  notFound: {
    backHome: "홈으로 돌아가기",
  },
  colophon: {
    title: "이 웹사이트는 어떻게 만들어졌나요",
    lede: "오래된 책에서는 마지막 페이지에 그 물건이 어떻게 만들어졌는지 알려줍니다. 이것이 바로 그 페이지입니다.",
    built:
      "[React](https://react.dev)와 [TypeScript](https://www.typescriptlang.org)로 만든 앱이고, 저장에서 화면까지의 거리가 보이지 않게 [Vite](https://vite.dev)로 짓습니다. 색과 여백은 [Tailwind CSS](https://tailwindcss.com)와 [shadcn/ui](https://ui.shadcn.com) — 토큰만, 날것의 팔레트는 쓰지 않습니다. 인터페이스에서 움직이는 것은 [Motion](https://motion.dev)이고, [GSAP](https://gsap.com)은 프로젝트 상세 페이지의 제목을 접습니다. 배경은 WebGL 셰이더이고, 대부분 [three.js](https://threejs.org) 위에서 돌아갑니다.",
    faces:
      "글자는 본문에 [Geist](https://vercel.com/font), 이름에 너비를 넓힌 [Mona Sans](https://github.com/github/mona-sans), 코드에 [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono), 그리고 이런 먹색에 [Shippori Mincho B1](https://fonts.google.com/specimen/Shippori+Mincho+B1). 한국어와 일본어는 Apple 기기에서는 기기에 들어 있는 글꼴로, 그 밖의 모든 곳에서는 [Noto Sans KR](https://fonts.google.com/noto/specimen/Noto+Sans+KR)과 [Noto Sans JP](https://fonts.google.com/noto/specimen/Noto+Sans+JP)로 짭니다. [Vercel](https://vercel.com)에 살고, 원본은 [GitHub](https://github.com/lyfe691/sola)에 있습니다.",
    close: "취리히에서 손으로 짰습니다. 들러주셔서 감사합니다.",
    back: "돌아가기",
  },
  changelog: {
    title: "Changelog",
    subtitle:
      "이 사이트의 실시간 git 기록입니다. 커밋을 펼치면 메시지, 파일 트리, 패치를 볼 수 있습니다.",
    empty: "표시할 커밋이 없습니다.",
    error: "git 기록을 불러올 수 없습니다.",
    retry: "다시 시도",
    older: "이전 기록 불러오기",
    viewOnGitHub: "GitHub에서 보기",
    thisDeploy: "이 배포",
    truncated: "diff가 잘렸습니다. 전체 커밋은 GitHub에서 확인하세요.",
    unavailable: "패치 생략 (바이너리이거나 너무 큼).",
    files: "{count}개 파일",
    expand: "커밋 표시",
    collapse: "커밋 숨기기",
    showMore: "더 보기",
    showLess: "접기",
    pr: "PR #{number}",
  },
  footer: {
    atw: "이 웹사이트에 대해",
    madeWith: "제작 도구",
    by: "제작자",
    rights: "모든 권리 보유.",
    navigation: "탐색",
    connect: "소셜",
    contact: "문의",
    contactForm: "문의 양식",
    privacy: "개인 정보 보호 정책",
    legal: "법적 고지",
    changelog: "Changelog",
  },
  about: {
    title: "소개",
    intro:
      "저는 Yanis Sebastian Zürcher, {age}살, 취리히에 사는 소프트웨어 개발자입니다. [WISS](https://www.wiss.ch)에서 컴퓨터 과학을 2년 공부했습니다. 그 과정의 일환으로 [nadlo](https://nadlo.ch)에서 인턴십 중이고, 2027년 7월까지입니다.",
    hobbies:
      "풀스택으로 일합니다. 하지만 즐거운 건 UI와 디자인입니다. 어떻게 보여야 하고 어떻게 쓰여야 하는지를 정하는 게 좋고, 일에서 진짜 시간을 쓰고 싶은 부분이 거기입니다.",
    philosophy: {
      title: "일하는 방식",
      clean:
        "코드는 반년 뒤에도 읽혀야 합니다. 똑똑해 보이는 부분은 지루해질 때까지 다시 씁니다.",
      simplicity:
        "기능을 설명하는 데 문단이 필요하면 아마 두 개입니다. 남은 게 뻔해질 때까지 깎습니다.",
      learning:
        "아직 못 만드는 다음 걸 만들면서 배웁니다. 문서, 레포, 그리고 공개적으로 부수기.",
    },
    interests: {
      title: "관심사",
      nature: {
        title: "야외",
        description:
          "되도록 자주 밖에 나가려고 합니다. 주로 하이킹이고, 가끔은 목적지 없는 긴 산책이기도 합니다. 스위스에 살면 그게 쉽고 알프스도 가깝습니다. 화면 앞에서 너무 오래 앉아 있은 뒤, 트레일에서 몇 시간을 보내는 건 머리를 비우는 데 여전히 가장 좋은 방법 중 하나입니다.",
      },
      tech: {
        title: "오픈 소스",
        description:
          "오픈 소스는 체크리스트가 아니라, 정말 관심 가는 프로젝트가 있을 때만 기여합니다. 대개 성능, 접근성, 또는 이미 매일 쓰는 도구의 작은 사용성 개선 쪽입니다.",
      },
      learning: {
        title: "학습",
        description:
          "학교 밖에서도 책, 문서, 새로운 내용일 때는 강의를 섞어 계속 배웁니다. 요즘은 시스템 쪽과 브라우저가 내부에서 어떻게 동작하는지에 시간을 쓰고 있고, 그게 그대로 제가 만드는 프로젝트로 이어집니다.",
      },
      workspace: {
        title: "환경",
        description:
          "책상은 일부러 단순합니다. 모니터 두 대, 기계식 키보드, 잡동사니는 거의 없습니다. 가젯을 모으기보다 방해되지 않는 환경이 더 중요해서, 앉으면 방을 다시 정리할 필요 없이 바로 일할 수 있게 맞춰 둡니다.",
      },
    },
    testimonials: {
      title: "추천사",
      link: "함께 일하기",
      viewMore: "더 보기",
      visitWebsite: "웹사이트 방문",
      website: "웹사이트",
      roleAtCompany: "{company}의 {role}",
      viewLinkedIn: "링크드인 보기",
      modalTitle: "추천사",
      modalDescription: "{author}의 전체 평가",
      items: {
        koenitzer: {
          quote:
            "모든 소프트웨어 엔지니어링(IT) 과목에서 Yanis와 함께 일한 것은 정말 인상적인 경험이었습니다. 그의 기술력, 신뢰성, 문제 해결력은 차원이 달랐습니다. 정말 뛰어난 개발자이자 팀원입니다.",
          role: "인턴",
        },
        bichsel: {
          quote:
            "Yanis와 함께 일하는 것은 환상적인 경험이었습니다. 그는 모든 테마를 안내하면서 복잡한 문제에 대한 창의적인 해결책을 지속적으로 제시하고 모든 것을 제 시간에 전달했습니다. 정말 뛰어난 개발자입니다.",
          role: "인턴",
        },
        venzin: {
          quote:
            "야니스는 기술력과 디자인 감성을 겸비한 보기 드문 브랜드입니다. 그가 우리를 위해 만든 WISS 포럼은 모든 기대를 뛰어넘었고 우리의 온라인 존재감을 크게 향상시켰습니다.",
          role: "선생님",
        },
      },
    },
    certifications: {
      link: "인증",
    },
    resume: {
      buttonLabel: "이력서",
      title: "이력서",
      description:
        "두 페이지, 영어 또는 독일어. 여기서는 주소와 전화번호를 가렸습니다. 전체 버전은 [이메일](mailto:yanis.sebastian.zuercher@gmail.com)로 보내드립니다.",
      languageLabel: "언어",
      read: "여기서 읽기",
      download: "PDF 다운로드",
      open: "PDF 열기",
      back: "뒤로",
      failed: "여기서는 표시할 수 없습니다. 대신 PDF를 열어 주세요.",
    },
    github: {
      title: "GitHub 활동",
      overview: "개요",
      totalCount: "{{year}}년 {{count}}회 기여",
      totalCountLastYear: "지난 1년간 {{count}}회 기여",
      legendLess: "적음",
      legendMore: "더",
      dayTooltip: "{date}에 {count}개 기여",
      loadError: "지금은 참여 데이터를 로드할 수 없습니다.",
    },
    philosophyLabels: {
      clean: "읽히는 코드",
      simplicity: "더 적게",
      learning: "만들며 배우기",
    },
  },
  contact: {
    title: "문의하기",
    description: "질문이 있거나 함께 일하고 싶나요? 언제든지 문의하세요!",
    formTitle: "메시지 보내기",
    reachOut: "아니면 저한테 직접 연락주세요",
    formNote:
      "[Formspree](https://formspree.io)로 전송 · [개인 정보 보호 정책](/privacy)",
    expectations: {
      title: "무엇을 기대해야 할까요?",
      items: [
        "하루 이틀 안에 답변이 옵니다",
        "아이디어에 대한 명확하고 부담 없는 대화",
        "범위, 일정, 적합성에 대한 솔직한 의견",
        "보내 주신 정보는 답장하는 데에만 사용됩니다",
      ],
    },
    nameLabel: "이름",
    namePlaceholder: "이름을 입력하세요",
    emailLabel: "이메일",
    emailPlaceholder: "your.email@example.com",
    messageLabel: "메시지",
    messagePlaceholder: "메시지를 입력하세요...",
    send: "메시지 보내기",
    sending: "전송 중...",
    successMessage: "메시지를 보내주셔서 감사합니다! 곧 다시 연락드리겠습니다.",
    errorMessage: "문제가 발생했습니다. 다시 시도해 주세요.",
    subjectLabel: "테마",
    subjectPlaceholder: "테마를 입력하세요",
    validation: {
      nameRequired: "이름을 입력해주세요.",
      emailRequired: "이메일을 입력해주세요.",
      emailInvalid: "유효한 이메일 주소를 입력하세요.",
      subjectRequired: "제목을 입력하세요.",
      messageRequired: "메시지를 입력해주세요.",
    },
  },
  services: {
    title: "서비스",
    getStarted: "시작하기",
    services: {
      fullstack: {
        title: "풀스택 개발",
        price: "CHF 75/시간부터",
        features: [
          "반응형 웹 애플리케이션",
          "RESTful API 개발",
          "데이터베이스 설계 및 구현",
          "성능 최적화",
        ],
      },
      frontend: {
        title: "프론트엔드 개발",
        price: "CHF 65/시간부터",
        features: [
          "React 개발",
          "UI/UX 구현",
          "애니메이션과 상호작용",
          "모바일 우선 디자인",
        ],
      },
      backend: {
        title: "백엔드 개발",
        price: "CHF 70/시간부터",
        features: [
          "API 아키텍처",
          "데이터베이스 관리",
          "서버 최적화",
          "보안 구현",
        ],
      },
    },
    page: {
      statement:
        "웹사이트, 웹 앱, 그리고 그 뒤의 백엔드를 취리히에서 만듭니다.",
      offeringsLabel: "하는 일",
      offerings: {
        websites: {
          name: "웹사이트",
          line: "빠르게 열리고 어떤 화면에서도 잘 읽히는 기업 및 제품 사이트.",
        },
        apps: {
          name: "웹 앱",
          line: "로그인해서 매일 쓰는 제품을 첫 화면부터 데이터베이스까지.",
        },
        backend: {
          name: "백엔드",
          line: "API, 데이터베이스, 로그인, 그리고 이들이 돌아가는 인프라.",
        },
      },
      cta: "문의하기",
      closing: {
        title: "만들고 싶은 것이 있나요?",
        line: "몇 줄로 알려 주세요. 제가 맞는 사람인지 말씀드리겠습니다.",
      },
    },
    contactTemplate: {
      inquiry: "문의",
      greeting: "안녕하세요 야니스님,",
      interested: "귀하의 {service} 서비스에 관심이 있습니다.",
      discuss: "다음 내용을 논의하고 싶습니다:",
      closing: "답변 기다리겠습니다!",
    },
  },
  errorBoundary: {
    title: "문제가 발생했습니다",
    message:
      "예기치 않은 오류가 발생했습니다. 페이지를 새로고침하면 대부분 해결됩니다.",
    reload: "새로고침",
  },
} satisfies Translation;
