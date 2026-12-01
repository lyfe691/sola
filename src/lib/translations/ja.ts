/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 */
import type { Translation } from "./en";

export const ja = {
  seo: {
    home: {
      description:
        "スケーラブルで高速、丁寧に設計されたシステムに注力。インフラ、アイデンティティ、UI などの領域で活動。",
    },
    about: {
      description:
        "Yanis Sebastian Zürcher — {age} 歳、チューリッヒ。フルスタック開発者。経歴、GitHub のアクティビティ、仕事の進め方。",
    },
    projects: {
      description:
        "フルスタック、フロントエンド、バックエンド、ツールなどの制作物。",
    },
    skills: {
      description:
        "React、TypeScript、Spring Boot、Docker などの技術スタック。",
    },
    experience: {
      description:
        "nadlo と Gesundheitswelt Zollikerberg でのインターンシップ、フリーランスで制作したウェブサイト、そして 2027 年にアプリケーション開発の EFZ で修了する WISS の課程。",
    },
    contact: {
      description: "案件、コラボレーション等のご連絡はこちらから。",
    },
    services: {
      description:
        "ウェブサイト、ウェブアプリ、そしてそれを支えるバックエンドを、チューリッヒで作っています。",
    },
    privacy: {
      description:
        "sola.ysz.life が処理する情報と、その受け取り手について。ホスティング、分析、お問い合わせフォーム、第三者へのリクエスト、ブラウザのストレージ、ユーザーの権利。",
    },
    notFound: {
      description: "要求されたリソースは見つかりませんでした。",
    },
    certifications: {
      description: "資格と認定の一覧。検証リンク付き。",
    },
    changelog: {
      description:
        "sola の git log — GitHub 履歴のコミット、ファイルツリー、パッチ。",
    },
  },
  certifications: {
    title: "認定・資格",
    subtitle:
      "修了したコースと合格した試験です。証明書を開くと全文を読めます。",
    certificateAlt: "{title}（{issuer} 発行）",
    empty: "公開中の認定はまだありません。",
    verify: "検証",
    expired: "有効期限切れ",
    credentialId: "資格 ID",
    expires: "有効期限",
    viewPdf: "PDF を表示",
  },
  common: {
    home: "ホーム",
    present: "現在",
    overview: "概要",
    a11y: {
      openMenu: "メニューを開く",
      closeMenu: "メニューを閉じる",
      contactTopics: "ご用件を選ぶ",
      primaryNav: "メインナビゲーション",
      toggleLanguage: "言語を切り替える",
      toggleTheme: "テーマを切り替える",
      commandPalette: "コマンドパレット",
      commandPaletteHint: "コマンドを検索…",
      scrollToTop: "トップへ戻る",
      terminal: "ターミナル",
      browserBack: "戻る",
      browserForward: "進む",
      browserReload: "再読み込み",
      browserWindow: "{url} を表示しているブラウザウィンドウ",
      browserPages: "ページ",
      codeSteps: "コードのステップ",
    },
    menu: {
      appearance: "外観",
      themes: "テーマ",
      customThemes: "カスタムテーマ",
      background: "背景",
    },
    diff: {
      showDiff: "git diff を表示",
      exit: "git diff を非表示",
      hint: "現在のページを最後に変更したコミットを表示します。",
      deployed: "このデプロイの元になったコミットです。",
      noChanges: "このページの変更履歴はありません。",
      viewOnGitHub: "GitHub で見る",
      error: "diff を読み込めませんでした。",
      retry: "再試行",
      unavailable: "このファイルのテキスト diff はありません。",
      truncated: "一部省略 — 完全な diff は GitHub で。",
      file: "ファイル",
      files: "ファイル",
      filesNav: "このコミットのファイル",
    },
    backgroundHints: {
      section: "一部の背景はダークモードの方が見栄えが良いです。",
    },
    callout: {
      title: "自分好みに",
      content:
        "{themes}種類のテーマと{backgrounds}種類のアニメーション背景を、このメニューから選べます。",
      open: "見てみる",
      done: "了解",
    },
    none: "なし",
    search: "検索",
    searchSite: "サイトを検索…",
    searchProjects: "プロジェクトを検索…",
    copied: "コピーしました。",
    copyCode: "コードをコピー",
    copyFailed: "コピーできませんでした。",
    wrapLines: "行を折り返す",
    command: {
      placeholder: "サイトを検索、またはコマンドを実行…",
      scopedPlaceholder: "検索…",
      noResultsFor: "「{query}」に一致する結果はありません",
      noResultsHint: "プロジェクト、技術、ページの名前で探してみてください。",
      groups: {
        navigation: "ナビゲーション",
        theme: "テーマ",
        language: "言語",
        background: "背景",
        sections: "プロジェクトの詳細",
      },
      footer: {
        navigate: "移動",
        select: "選択",
        close: "閉じる",
      },
    },
    techStack: "技術スタック",
    links: "リンク",
    chromeStore: "Chrome ストア",
    visitSite: "サイトを見る",
    sourceCode: "ソースコード",
    sourcePrivate: "ソースコードは非公開です。",
    linkPrivate: "ライブアプリは非公開です。",
    demo: "デモ",
    moreProjects: "他のプロジェクト",
    onThisPage: "目次",
    onlyInEnglish: "この記事は現在、英語でのみお読みいただけます。",
    linkToSection: "セクションへのリンク: {title}",
    close: "閉じる",
    expandImage: "画像を拡大",
    expandImageNamed: "画像を拡大: {alt}",
    expandedImage: "拡大画像",
    previousImage: "前の画像",
    nextImage: "次の画像",
    imageOf: "画像 {current} / {total}",
    expandVideo: "動画を拡大",
    expandVideoNamed: "動画を拡大: {alt}",
    play: "再生",
    pause: "一時停止",
    videoPosition: "再生位置",
    moreOnGithub: "GitHub で見る",
    view: "表示",
    update: {
      title: "ちょっと更新しました",
      description: "ページを再読み込みしてね。",
      later: "後で",
      refresh: "更新",
      dismiss: "閉じる",
    },
  },
  feed: {
    recentActivity: "最近のアクティビティ",
    lastEvents: "直近{count}件",
    noActivity: "最近のアクティビティはありません",
    loadError: "最近のアクティビティを読み込めませんでした",
    checkBack: "後でもう一度ご確認ください",
    moreSuffix: "件",
    commit: "{count}件のコミット",
    commits: "{count}件のコミット",
  },
  nav: {
    viewAll: "すべて見る",
    about: "私について",
    experience: "経験",
    projects: "プロジェクト",
    skills: "スキル",
    contact: "お問い合わせ",
    services: "サービス",
  },
  i18n: {
    detectedNote: "検出: {lang}",
  },
  index: {
    greeting: "こんにちは、私は ",
    description1: "スイス・チューリッヒ在住、{age}歳のソフトウェア開発者。",
    description2: "スケーラブルで高速、考え抜かれたシステムを構築します。",
    description3: "インフラ、認証、インターフェースに取り組んでいます。",
    description4: "構造・明瞭さ・精度に重点を置いています。",
    nameSwitch: "名前を切り替える",
    currentlyWorkingOn: "現在は{projects}を開発中",
    currentProjects: "開発中のプロジェクト",
    contactMe: "お問い合わせ",
    viewProjects: "プロジェクトを見る",
  },
  experience: {
    title: "経験",
    subtitle:
      "2 つのインターンシップ、そのかたわらで制作しているフリーランスのウェブサイト、そしてインターンシップを含む 4 年間の WISS の課程です。",
    sections: {
      work: "職務",
      education: "学歴",
    },
    chips: {
      onsite: "オンサイト",
      remote: "リモート",
      hybrid: "ハイブリッド",
      internship: "インターンシップ",
      full_time: "フルタイム",
      part_time: "パートタイム",
      contract: "契約",
      freelance: "フリーランス",
    },

    nadlo: {
      role: "フルスタック ソフトウェアエンジニア",
      company: "nadlo",
      location: "スイス、バーデン",
      description:
        "nadlo はバーデンにあるウェブ制作会社です。ここで、同社の自社プロダクトとクライアント案件を作っています。このインターンシップは WISS の課程の実務にあたる部分で、2027 年 7 月まで続きます。",
      achievements: [
        "nadlo の自社プロダクト Ura を設計・制作しました。iPhone と Android 向けのスノーモービル用ナビアプリで、React、Capacitor、MapLibre で書いています。それを紹介する Next.js のウェブサイトも作りました。",
        "ある配送会社のために、配送車両のライブマップ Fleetmap を Next.js、Supabase、MapLibre で制作しました。",
        "クライアントのモバイルアプリ向けのゲームサーバーを、Nakama 上に Docker と GitHub Actions を使って構築しました。",
        "現在は、nadlo のクリスマスキャンペーン向けのブラウザゲームを Next.js、Three.js、Supabase で制作しています。",
      ],
    },
    freelance: {
      role: "フリーランス Web エンジニア",
      company: "フリーランス",
      location: "スイス、チューリッヒ",
      description:
        "かたわらで制作しているウェブサイトです。Next.js と CMS で作るので、内容は持ち主が自分で編集できます。",
      achievements: [
        "perspectas.ch：チューリッヒ近郊のコンサルティング・採用支援会社のウェブサイトで、Next.js と Sanity で作りました。2 人のパートナーが、すべてのテキストと画像を自分たちで編集しています。",
        "worklifesparring.ch：perspectas.ch と同じコードベースで作った 2 つ目のサイトです。",
        "Montu：スイスの山行記録サイトで、クライアントのために制作しました。GPX をアップロードすると、各ルートが標高プロファイルとともに Mapbox の地形図に描かれます。",
      ],
    },
    gz: {
      role: "IAM デベロッパー",
      company: "Gesundheitswelt Zollikerberg",
      location: "スイス、ツォリカーベルク",
      description:
        "WISS の課程で最初のインターンシップで、ID およびアクセス管理（IAM）に携わりました。",
      achievements: [
        "PowerShell と Python で、ID およびアクセス管理（IAM）のワークフローを自動化しました。",
        "Active Directory の保守と、ユーザーアカウントのプロビジョニングを行いました。",
        "IT インフラの改善に取り組みました。",
        "Power Apps のキャンバスアプリの作成と管理について、Microsoft Applied Skills の資格を取得しました（2025 年 10 月）。",
      ],
    },
    wiss: {
      role: "Informatiker EFZ（アプリケーション開発）",
      company: "WISS",
      location: "スイス、チューリッヒ",
      description:
        "2027 年夏にアプリケーション開発の EFZ で修了する、4 年間の課程です。最初の 2 年間は全日制の学校で、2023 年 8 月から 2025 年 7 月まででした。残りの 2 年間はインターンシップで、最初は Gesundheitswelt Zollikerberg、現在は nadlo です。",
      achievements: [
        "ChatApp：ルームのあるリアルタイムチャットで、Spring Boot、MongoDB、WebSocket を使い、学校のモジュールで制作しました。",
        "MediaWiki、Nextcloud、Gogs を並べて動かす Docker Compose の構成で、クラスメートと一緒に構築し、ドキュメントにまとめました。",
        "WISS Forum：フロントエンドが React と TypeScript、バックエンドが Spring Boot と MongoDB のフォーラムで、学校のモジュールで制作しました。",
      ],
    },
    sek: {
      role: "Sek A",
      company: "Lachenzelg",
      location: "スイス、チューリッヒ",
      description: "チューリッヒでの 3 年間の中等学校で、Sek A レベルです。",
      achievements: [
        "最終プロジェクトとして、Unreal Engine で環境を制作しました。",
      ],
    },
  },
  projects: {
    title: "プロジェクト",
    viewDetails: "詳細を見る",
    viewGithub: "コードを見る",
    sortBy: "並べ替え",
    sortOptions: {
      featured: "おすすめ",
      newest: "新しい順",
      oldest: "古い順",
      name: "名前（A–Z）",
    },
    origin: {
      label: "プロジェクトの種類",
      all: "すべて",
      personal: "個人",
      work: "仕事",
    },
    personalProject: "個人プロジェクト",
    role: {
      nadlo: {
        label: "nadlo で制作",
        sourcePrivate: "nadlo で制作したため、ソースコードは非公開です。",
      },
      freelance: {
        label: "フリーランスのプロジェクト",
        sourcePrivate:
          "フリーランスのプロジェクトのため、ソースコードは非公開です。",
      },
    },
    empty: "まだ何もありません",
    emptyDescription:
      "この種類のプロジェクトは、公開され次第ここに表示されます。",
    visitProject: "プロジェクトを見る",
    list: {
      codeExtractor: {
        title: "ウェブサイトコード抽出ツール",
        tagline: "どんなサイトのコードも ZIP ひとつに",
        description:
          "Website Code Extractor は、Web サイトの HTML、CSS、JavaScript、画像をフォルダ構成を保ったまま 1 つの ZIP ファイルとしてダウンロードする Chrome / Edge 拡張機能です。ワンクリックで、設定は不要です。Chrome ウェブストアで約 7000 人のユーザーがいて、静的なサイトでもっともよく動作します。",
        overview:
          "Website Code Extractor は、ページがどう作られているかを調べるために保存する、ボタン 1 つの Chrome と Edge の拡張機能です。ダウンロードした ZIP は、フォルダからそのまま開けます。HTML が参照するスタイルシート、スクリプト、画像が、その隣に保存され、新しいパスでリンクされているからです。",
      },
      applicare: {
        title: "AppliCare",
        tagline: "すべての応募をひとつの場所で",
        description:
          "AppliCare は就職・転職活動の応募状況を管理するアプリです。応募ごとに「応募済み」から「内定」までのステータスを記録し、期限つきのタスクを紐づけ、成功率と推移のグラフが並ぶダッシュボードで進み具合を確認できます。React、Ant Design、Spring Boot、MongoDB で構築しました。",
        overview:
          "AppliCare は、React のインターフェースから、Java の API、その裏のデータベースまで、最初から最後まで私が作った就職活動の応募管理アプリです。API はすべてのリクエストを、署名付きトークンを通してユーザーに結びつけるので、それぞれのアカウントが目にするのは、自分の応募とタスクだけです。",
      },
      osint: {
        title: "OSINT ウェブサイト",
        tagline: "調査スキルを磨く",
        description:
          "OSINT Exercises は、公開情報から情報を見つけ出すオープンソース・インテリジェンス（OSINT）を練習するためのサイトです。各演習には背景説明といくつかの課題があり、難易度は初級からエキスパートまで。新しい演習は誰でもサイトから投稿できます。",
      },
      chatapp: {
        title: "ChatApp",
        tagline: "Spring Boot製のリアルタイムチャット",
        description:
          "ChatApp はリアルタイムのチャットプラットフォームです。アカウントを作成してメールアドレスを確認すれば、自分で作ったルームや参加したルームで会話できます。メッセージは WebSocket でやり取りされ、裏側では Spring Boot と MongoDB が動いています。学校のモジュールの課題として制作しました。",
      },
      vmDetector: {
        title: "仮想マシン検出ツール",
        tagline: "仮想マシン上かどうかを判定",
        description:
          "自分が仮想マシンの中で動いているかどうかを判定する、小さな Java 製ツールです。BIOS、CPU、ネットワークカードの MAC アドレス、Windows レジストリを調べ、ハイパーバイザーが残す痕跡を探します。",
      },
      viewCounter: {
        title: "ビューカウンター",
        tagline: "Redisで動くページビューカウンター",
        description:
          "ページの閲覧数カウンターです。トップページが開かれるたびに 1 ずつ増え、カウントは Redis に保存されるので再起動しても消えません。Java の Web アプリで Redis をどう使うかを学ぶための、小さな Spring Boot プロジェクトです。",
      },
      dockerService: {
        title: "Dockerサービスデプロイメント",
        tagline: "ComposeでMediaWiki・Nextcloud・Gogsを構築",
        description:
          "MediaWiki、Nextcloud、Gogs を並べて動かす Docker Compose 構成です。データは永続化され、Portainer で監視します。Benicio Von Felten と一緒に構築し、ドキュメントを書いた学校のプロジェクトです。",
      },
      phishing: {
        title: "フィッシングウェブサイトチュートリアル",
        tagline: "フィッシングページの仕組みを学ぶ",
        description:
          "フィッシングページがどのように作られているかを順を追って解説し、実物を見たときに見抜けるようにするためのチュートリアルです。教育目的に限ります。",
      },
      otw: {
        title: "OverTheWireガイド",
        tagline: "Banditのレベル0〜14を攻略",
        description:
          "[OverTheWire の Bandit](https://overthewire.org/wargames/bandit/) というウォーゲームの最初の 15 レベル（0〜14）を解説した攻略ガイドです。各レベルに課題と解答があり、解答はコマンドとその出力で示しています。概要では、各レベルの内容を 1 行でまとめています。",
      },
      sola: {
        title: "Sola",
        tagline: "ReactとTypeScriptで作るモダンなポートフォリオ",
        description:
          "Sola は私の個人サイトです。React・TypeScript・Tailwind CSS で構築し、プロジェクトやスキル、経験をクリーンかつモダンに紹介します。",
        overview:
          "Sola は私のポートフォリオサイトで、React・TypeScript・Tailwind CSS で作っています。テーマはカラートークンの組み合わせで、すべてのコンポーネントが固定の色ではなくこのトークンを読み込みます。そのためテーマを切り替えると、ページの後ろで動く背景まで含めて、サイト全体の色が一度に変わります。",
      },
      kinoa: {
        title: "Kinoa",
        tagline: "無料でストリーミング、ノイズなし",
        description:
          "Kinoa は映画とドラマの無料ストリーミングサイトです。作品を開けば同じページでそのまま再生でき、アカウントは不要です。アカウントを作ると、公開 @ハンドルのプロフィール、ウォッチリスト、フィード、メッセージ、そしてホストの再生に全員が合わせて観る Watch Together ルームが使えます。作品情報は TMDB から取得し、動画は外部ホスターの埋め込みプレーヤーで再生されます。",
        overview:
          "Kinoa は、映画とドラマを無料で観られるサイトで、プレーヤーの周りにソーシャルな層があります。プロフィール、フィード、コメント、メッセージ、そして Watch Together ルームです。2025 年 11 月から、Supabase 上の Next.js アプリとして作っていて、月に約 4 万人が使っています。",
      },
      self: {
        title: "Self",
        tagline: "Windows向けに再構築したNeofetch",
        description:
          "Self は、Linux の Neofetch のように、システム情報を画像や ASCII アートと並べてターミナルに表示する Windows 向けツールです。PowerShell のコマンド 1 つでインストールでき、画像はカラーブロックまたは点字で描画され、テーマも設定できます。Python で書かれています。",
        overview:
          "Self は、Neofetch の画像とシステム情報を並べた画面を、Windows PowerShell に持ち込みます。2025 年 5 月に Python で書いたもので、PowerShell のコマンド 1 つでユーザーごとにインストールでき、短いセットアップウィザードで設定します。",
      },
      taco: {
        title: "Taco",
        tagline: "犬のサイトを、再利用できるテンプレートとして",
        description:
          "Taco は兄の犬を紹介するサイトで、使い回せるテンプレートとして作りました。英語・スペイン語・日本語のページと言語の自動判定、ブログ、ギャラリー、問い合わせページがあります。Next.js、TypeScript、Tailwind CSS で構築しました。",
        overview:
          "Taco は兄のポメラニアンで、これはそのウェブサイトです。この種の次の小さなサイトも同じコードから始められるように作ってあり、新しい色と新しいテキストに入れ替えるだけで済みます。",
      },
      thoughts: {
        title: "Thoughts",
        tagline: "思索、断片、そしてメモ",
        description:
          "Thoughts は、このポートフォリオとは別に、考えたことや断片、メモを書き留めている小さなサイトです。記事は MDX ファイルで、ゲストブックには訪れた人が自分の言葉を残せます。[Shu Ding](https://shud.in) さんの個人サイトに影響を受けました。",
        overview:
          "Thoughts は、このポートフォリオとは別にしてある、私の文章のサイトです。飾り気のないテキストの数ページと、誰でも書き込めるゲストブックからなります。2025 年 8 月に、Vercel 上の Next.js アプリとして作りました。記事は MDX ファイルで、ゲストブックは Postgres にあります。",
      },
      magi: {
        title: "magi",
        tagline: "正確さを重視した非同期ポートスキャナ",
        description:
          "magi は Rust で書かれた高速な TCP/UDP ポートスキャナーです。通常の接続でスキャンするので root は不要で、実際に観測したことだけを報告します。テストできなかったポートは closed ではなく untestable と表示されます。Linux、macOS、Windows にコマンド 1 つでインストールできます。",
        overview:
          "magi は TCP と UDP に対応したコマンドラインのポートスキャナーで、tokio 上で Rust を使って書かれています。Linux、macOS、Windows 向けのビルド済みリリースと、magi.ysz.life の小さなサイトがあります。スキャンの中核は独自の結合テストを持つライブラリで、コマンドラインのツールはその上の薄い層です。",
      },
      luma: {
        title: "Luma",
        tagline: "自分のキーで、どのモデルとも",
        description:
          "Luma は主要な AI モデルをまとめて使えるチャットアプリです。自分の API キーを登録すれば、ひとつの会話の中で Claude、GPT、Gemini、Grok などを切り替えられます。過去のメッセージを編集すると会話が分岐し、どちらの流れも残ります。キーは暗号化してから保存されます。",
        overview:
          "Luma は、多くのモデルプロバイダーに対応した Web チャットアプリで、ユーザー自身の API キーで動きます。Next.js、Vercel AI SDK、Supabase で作られています。会話はメッセージの木として保存され、キーは AES-256-GCM で暗号化されて、そのキーを使うリクエストのときにだけ、サーバーで復号されます。",
      },
      perspectas: {
        title: "perspectas.ch",
        tagline: "黄色い点を軸にしたコンサルティングサイト",
        description:
          "チューリッヒ近郊のコンサルティング・採用支援会社 [perspectas gmbh](https://www.perspectas.ch) のウェブサイトを、Next.js と Sanity で作り直しました。テキストも画像もすべて CMS にあるため、2 人のパートナーが自分たちで変更を公開できます。デザインのアクセントはひとつだけで、ロゴの黄色い点が見出しの句点も兼ねています。",
        overview:
          "perspectas gmbh は、チューリッヒ近郊の Wetzikon にある、2 人のパートナーが営むコンサルティング・採用支援の会社です。ウェブサイトはドイツ語で、2 つの読者層に同時に語りかけます。人材面の助けが必要な企業と、次の仕事を探している人です。",
      },
      ura: {
        title: "Ura",
        tagline: "オフラインでも使えるフィンランドのスノーモービル・ナビ",
        description:
          "Ura はフィンランド向けのスノーモービル用ナビで、iOS と Android に対応しています。約 2900 本のルートと、給油所・カフェ・山小屋など約 3500 か所を端末に保存するので、電波の届かない場所でも使えます。いまルート上にいるかどうか、外れているときは最寄りのルートまでの距離を教えてくれます。",
        overview:
          "Ura は、私が nadlo で設計・制作しました。iPhone と Android 向けのライダー用アプリと、それを紹介するウェブサイトの ura-app.com です。アプリは React と TypeScript で書かれ、Capacitor を通して両方のスマートフォンで動き、地図は MapLibre で描画されます。",
      },
      montu: {
        title: "Montu",
        tagline: "GPXから地図と標高を描く山行記録",
        description:
          "Montu はドイツ語の山行記録サイトで、自分でツアーを書き写真を撮るクライアントのために制作しました。GPX ファイルをアップロードすると、ページが地形図上のルートと標高プロファイルを描きます。ツアーも写真もその他のテキストも CMS で編集できるので、新しいツアーの公開に開発者は必要ありません。",
        overview:
          "Montu は、スイスの山行をドイツ語でまとめた記録で、夏の縦走から山スキーやスプリットボードのツアーまでを収めています。文章も写真も、クライアント自身が手がけています。各ツアーのページはその日についての彼の記録で、あとに続きたい人のために、ルート、数値、行きと帰りの道のりが添えられています。",
      },
      qr: {
        title: "QR",
        tagline: "装飾したQRコードを、その場でスキャン検証",
        description:
          "qr.ysz.life は、すべてブラウザ内で動作する QR コードジェネレーターです。ドットやコーナーのスタイルを選び、グラデーションやロゴを加えて、PNG・SVG・JPEG・WebP で書き出せます。内蔵のスキャンテストが完成したコードを読み取り直すので、印刷する前にちゃんと読み取れることを確認できます。",
        overview:
          "qr.ysz.life は、スタイルを凝らした QR コードのためのジェネレーターです。ドットの形、色とグラデーション、中央のロゴを設定できます。スタイルを凝らすことはコードを読み取れなくする原因にもなるため、書き出した画像をデコードして、まだ読み取れるかどうかも確かめます。",
      },
      vault: {
        title: "Vault",
        tagline: "KeycloakとFastAPI、realmはTerraformで定義",
        description:
          "Vault は OpenID Connect を学ぶためのローカルサンドボックスです。Keycloak がトークンを発行し、FastAPI のサービスがそれを検証し、Next.js のフロントエンドがロールで制限されたダッシュボードを表示します。ID 設定は Terraform で宣言されているので、コマンド 1 つで全体を壊して作り直せます。",
        overview:
          "Vault は、1 台のマシンで動く OpenID Connect のサンドボックスで、Keycloak とそのデータベースは Docker で動きます。レルムからデモユーザーまで、Keycloak に必要なものはすべて Terraform で書かれているので、terraform apply 1 回で、ID 管理の構成全体を何もないところから作り直せます。",
      },
      fleetmap: {
        title: "Fleetmap",
        tagline: "配送車のGPSを事務所のモニターへ",
        description:
          "Fleetmap は配送車両のライブマップです。各車両のスマートフォンが位置を送信し、オフィスの画面に全車両の動きが停車地・ETA・遅延とともに表示されます。過去30日間の任意の日を、記録された走行データから再生できます。Next.js、Supabase、MapLibre で構築しました。",
        overview:
          "Fleetmap は、スイスのある配送会社のために、オフィスの壁に掛ける画面として私が nadlo で作りました。Supabase 上で動く Next.js のアプリで、マップは MapLibre で描画し、道路のルートと到着時刻は OSRM で算出しています。",
      },
      shipIt: {
        title: "Ship It by Christmas",
        tagline: "小さなエージェンシーで過ごす12月、扉は1日ひとつ",
        description:
          "Ship It by Christmas は nadlo のクリスマスキャンペーンで、小さなデジタルエージェンシーを 12 月いっぱい経営する 3D のブラウザゲームです。案件を受け、チームを雇い、より大きなオフィスへ移っていき、アドベントカレンダーの扉が毎日ひとつ開きます。オフィスは Three.js でコードから作られています。ログインしたプレイヤーは公開ランキングに載りますが、スコアが認められるのは、サーバーが同じルールでエージェンシーの操作を再生し直してからです。",
        overview:
          "Ship It by Christmas は、nadlo の 2026 年のクリスマスキャンペーンとして私が nadlo で作ったゲームで、12 月 1 日に shipit.nadlo.ch で公開されました。オフィスを React Three Fiber で描く Next.js アプリで、同じ TypeScript のルールがブラウザとサーバーの両方で動きます。サーバーは、ログインしたプレイヤーの操作を、スコアがランキングに載る前に再生して確かめます。",
      },
      gameServer: {
        title: "ゲームサーバー",
        tagline: "クライアントのアプリ向けの小さなゲーム17本",
        description:
          "クライアントのモバイルアプリ向けのゲームサーバーです。カードゲームやボードゲームからパズル、アーケードの定番まで 17 本の小さなゲームがあり、アプリはそれぞれを専用のアドレスで 1 本ずつ、アプリの配色のまま開きます。そのうち 16 本は通信なしでも遊べます。ランキングとオンライン対戦は Nakama を通り、Nakama はスコアと募集中のルームを CockroachDB に保存します。ゲームと Nakama はひとつの Docker イメージにまとめて配布され、リリースのたびに GitHub Actions がビルドします。",
        overview:
          "このゲームサーバーは、クライアントのモバイルアプリのために、2026 年の 5 月と 6 月に私が nadlo で作りました。17 本の小さなゲームと、その裏で動くサーバーです。ゲームは React と TypeScript で書いたひとつのアプリで、1 本ごとにルートがあります。ランキングとオンラインのルームは Nakama の上で動き、そこに私が書いた Lua モジュールが 2 つ載っています。",
      },
      worklifesparring: {
        title: "worklifesparring.ch",
        tagline: "perspectas.ch と同じアプリで動くキャリアスパーリング",
        description:
          "worklifesparring.ch は perspectas gmbh のキャリアスパーリングのサイトで、次の一歩を整理したい経験豊富な専門職や管理職に向けたものです。サービス内容、無料のチェックインの予約、スパーリングを受けた人たち自身の言葉による声を載せています。perspectas.ch と同じ Next.js アプリで動き、アクセスされたドメインに応じてどちらかのサイトを返します。そのため 2 つのサイトでビルドもデプロイも Sanity プロジェクトもひとつで済み、Node.js サイトをひとつだけ含むホスティングプランに収まっています。",
        overview:
          "worklifesparring.ch は perspectas gmbh がキャリアスパーリングを提供するサイトです。次の一歩を整理したい経験豊富な専門職や管理職が、会社の 2 人のパートナーとスパーリングを行います。サイトはドイツ語で、私はこれを perspectas.ch をすでに配信していた Next.js アプリの中に作りました。いまはひとつのアプリが両方のドメインに応えています。",
      },
    },
  },
  skills: {
    title: "スキル",
    subtitle: "日常的に使用している技術とツール。",
    groups: {
      languages: "言語",
      frontend: "フロントエンド",
      backend: "バックエンド",
      infrastructure: "インフラ",
      security: "セキュリティ",
      tools: "ツール",
    },
    levels: {
      1: "学習中",
      2: "基礎",
      3: "実用",
      4: "熟練",
      5: "上級",
    },
    usedIn: "{count}件のプロジェクトで使用",
    usedInOne: "1件のプロジェクトで使用",
    projectCount: "{count}件のプロジェクト",
    projectCountOne: "1件のプロジェクト",
    everyProject: "すべてのプロジェクト",
  },
  notFound: {
    backHome: "ホームに戻る",
  },
  colophon: {
    title: "このサイトができるまで",
    lede: "本の巻末には、どう作られたかを記した奥付があります。ここは、このサイトの奥付です。",
    built:
      "[React](https://react.dev) と [TypeScript](https://www.typescriptlang.org) のアプリで、保存から画面までの距離を消すために [Vite](https://vite.dev) で組んでいます。色と余白は [Tailwind CSS](https://tailwindcss.com) と [shadcn/ui](https://ui.shadcn.com) — トークンだけ、生のパレットは使いません。界面で動くものは [Motion](https://motion.dev)、プロジェクトの詳細ページで題字を折るのは [GSAP](https://gsap.com)。背景は WebGL のシェーダーで、その多くは [three.js](https://threejs.org) の上にあります。",
    faces:
      "書体は、本文が [Geist](https://vercel.com/font)、名前が字幅を広げた [Mona Sans](https://github.com/github/mona-sans)、コードが [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)、そしてこの頁の墨が [Shippori Mincho B1](https://fonts.google.com/specimen/Shippori+Mincho+B1)。日本語と韓国語は、Apple の端末ならそこに備わる書体、それ以外は [Noto Sans JP](https://fonts.google.com/noto/specimen/Noto+Sans+JP) と [Noto Sans KR](https://fonts.google.com/noto/specimen/Noto+Sans+KR)。住まいは [Vercel](https://vercel.com)。源は [GitHub](https://github.com/lyfe691/sola)。",
    close: "チューリッヒにて、手組み。ご覧いただきありがとうございます。",
    back: "戻る",
  },
  changelog: {
    title: "Changelog",
    subtitle:
      "このサイトのライブな git 履歴。コミットを開くとメッセージ、ファイルツリー、パッチを読めます。",
    empty: "表示するコミットはありません。",
    error: "git 履歴を読み込めませんでした。",
    retry: "再試行",
    older: "さらに読み込む",
    viewOnGitHub: "GitHub で見る",
    thisDeploy: "このデプロイ",
    truncated: "diff は省略されています。完全なコミットは GitHub で。",
    unavailable: "パッチは省略（バイナリまたはサイズ超過）。",
    files: "{count} ファイル",
    expand: "コミットを表示",
    collapse: "コミットを非表示",
    showMore: "もっと見る",
    showLess: "折りたたむ",
    pr: "PR #{number}",
  },
  footer: {
    atw: "このウェブサイトについて",
    madeWith: "制作",
    by: "作成者",
    rights: "全著作権所有。",
    navigation: "ナビゲーション",
    connect: "接続",
    contact: "連絡先",
    contactForm: "フォームを介して",
    privacy: "プライバシーポリシー",
    legal: "法的",
    changelog: "Changelog",
  },
  about: {
    title: "私について",
    intro:
      "ヤニス・セバスチャン・ズルヒャー（Yanis Sebastian Zürcher）。{age}歳、チューリッヒ在住のソフトウェア開発者です。[WISS](https://www.wiss.ch)でコンピュータサイエンスを2年間学びました。その一環として、[nadlo](https://nadlo.ch)でインターンシップをしており、2027年7月まで続きます。",
    hobbies:
      "フルスタックで仕事をしています。でも楽しいのはUIとデザインです。見た目と使い心地を考えるのが好きで、仕事のなかで本当に時間を使いたいのはそこです。",
    philosophy: {
      title: "働き方",
      clean:
        "半年後も読めるコードがいい。賢い書き方は、退屈になるまで書き直します。",
      simplicity:
        "説明に段落が要る機能は、たぶん機能が二つ。残りが当たり前になるまで削ります。",
      learning:
        "まだ作れない次のものを作って学びます。ドキュメント、リポジトリ、公開で壊すこと。",
    },
    interests: {
      title: "興味",
      nature: {
        title: "アウトドア",
        description:
          "できるだけ定期的に外に出るようにしています。主にハイキングで、ときどき行き先のない長い散歩もします。スイスに住んでいるとそれがしやすく、アルプスも近いです。画面の前に長くいたあと、トレイルで数時間過ごすのは、頭をリセットするのにとても向いています。",
      },
      tech: {
        title: "オープンソース",
        description:
          "オープンソースへの貢献は、本当に気になるプロジェクトがあるときに限っています。チェックリストのためではありません。内容はだいたいパフォーマンス、アクセシビリティ、あるいは日常的に使っているツールの小さな使い勝手の改善です。",
      },
      learning: {
        title: "学習",
        description:
          "学校の外でも、本・ドキュメント・必要ならコースを混ぜながら学び続けています。最近はシステム寄りの話と、ブラウザが内部でどう動いているかが中心で、その知識はそのまま自分のプロダクトに返ってきます。",
      },
      workspace: {
        title: "環境",
        description:
          "机まわりは意図的にシンプルです。モニタ二枚、メカニカルキーボード、それ以外はあまり置きません。ガジェットを集めるより、邪魔にならない環境のほうが大事で、座ったらすぐ作業に入れるようにしています。",
      },
    },
    testimonials: {
      title: "推薦の声",
      link: "一緒に働く",
      viewMore: "もっと見る",
      visitWebsite: "ウェブサイトを見る",
      website: "ウェブサイト",
      roleAtCompany: "{company}・{role}",
      viewLinkedIn: "LinkedIn を見る",
      modalTitle: "推薦文",
      modalDescription: "{author} からの全文推薦",
      items: {
        koenitzer: {
          quote:
            "ソフトウェアエンジニアリング（IT）のすべての科目で Yanis と一緒に働けたのは、本当に印象的な経験でした。彼の技術力、信頼性、問題解決能力は別次元でした。本当に卓越した開発者であり、最高のチームメイトです。",
          role: "インターン",
        },
        bichsel: {
          quote:
            "Yanis と一緒に働けたのは素晴らしい経験でした。すべての科目で私を支え、複雑な問題にいつも創造的な解決策をもたらし、すべてを期限どおりに仕上げてくれました。本当に卓越した開発者です。",
          role: "インターン",
        },
        venzin: {
          quote:
            "Yanis は技術力とデザインセンスを兼ね備えた、まれな人材です。彼が私たちのために作った WISS Forum はあらゆる期待を超え、オンラインでの存在感を大きく高めてくれました。",
          role: "講師",
        },
      },
    },
    certifications: {
      link: "認定資格",
    },
    resume: {
      buttonLabel: "履歴書",
      title: "履歴書",
      description:
        "2ページ、英語またはドイツ語。ここでは住所と電話番号を伏せています。完全版は[メール](mailto:yanis.sebastian.zuercher@gmail.com)でお送りします。",
      languageLabel: "言語",
      read: "ここで読む",
      download: "PDFをダウンロード",
      open: "PDFを開く",
      back: "戻る",
      failed: "ここでは表示できませんでした。代わりにPDFを開いてください。",
    },
    github: {
      title: "GitHub アクティビティ",
      overview: "概要",
      totalCount: "{{year}}年のコントリビューション {{count}} 件",
      totalCountLastYear: "過去1年のコントリビューション {{count}} 件",
      legendLess: "少",
      legendMore: "多",
      dayTooltip: "{date}: {count} 件",
      loadError: "コントリビューションデータを読み込めませんでした。",
    },
    philosophyLabels: {
      clean: "読めるコード",
      simplicity: "足すより減らす",
      learning: "作って学ぶ",
    },
  },
  contact: {
    title: "お問い合わせ",
    description:
      "ご質問や協力のご提案などございましたら、お気軽にご連絡ください。",
    formTitle: "メッセージを送る",
    reachOut: "直接連絡する",
    formNote:
      "[Formspree](https://formspree.io) で送信 · [プライバシーポリシー](/privacy)",
    expectations: {
      title: "期待できること",
      items: [
        "1〜2日以内の返信",
        "あなたのアイデアについての気軽で明確な会話",
        "範囲・スケジュール・相性についての率直な意見",
        "いただいた情報は返信のためだけに使います",
      ],
    },
    nameLabel: "お名前",
    namePlaceholder: "あなたのお名前",
    emailLabel: "メールアドレス",
    emailPlaceholder: "your.email@example.com",
    messageLabel: "メッセージ",
    messagePlaceholder: "メッセージを入力してください...",
    send: "送信",
    sending: "送信中...",
    successMessage:
      "メッセージをお送りいただき、ありがとうございます。近日中にご連絡させていただきます。",
    errorMessage: "問題が発生しました。もう一度お試しください。",
    subjectLabel: "件名",
    subjectPlaceholder: "件名を入力",
    validation: {
      nameRequired: "お名前を入力してください。",
      emailRequired: "メールアドレスを入力してください。",
      emailInvalid: "有効なメールアドレスを入力してください。",
      subjectRequired: "件名を入力してください。",
      messageRequired: "メッセージを入力してください。",
    },
  },
  services: {
    title: "サービス",
    getStarted: "今すぐ始める",
    services: {
      fullstack: {
        title: "フルスタック開発",
        price: "CHF 75/時〜",
        features: [
          "レスポンシブWebアプリケーション",
          "RESTful API開発",
          "データベース設計と実装",
          "パフォーマンス最適化",
        ],
      },
      frontend: {
        title: "フロントエンド開発",
        price: "CHF 65/時〜",
        features: [
          "React開発",
          "UI/UX実装",
          "アニメーションと対話",
          "モバイルファースト設計",
        ],
      },
      backend: {
        title: "バックエンド開発",
        price: "CHF 70/時〜",
        features: [
          "API設計",
          "データベース管理",
          "サーバー最適化",
          "セキュリティ実装",
        ],
      },
    },
    page: {
      statement:
        "ウェブサイト、ウェブアプリ、そしてそれを支えるバックエンドを、チューリッヒで作っています。",
      offeringsLabel: "できること",
      offerings: {
        websites: {
          name: "ウェブサイト",
          line: "読み込みが速く、どの画面でも読みやすい企業サイトや製品サイト。",
        },
        apps: {
          name: "ウェブアプリ",
          line: "ログインして毎日使うプロダクトを、最初の画面からデータベースまで。",
        },
        backend: {
          name: "バックエンド",
          line: "API、データベース、認証、そしてそれらが動くインフラ。",
        },
      },
      cta: "お問い合わせ",
      closing: {
        title: "作りたいものはありますか？",
        line: "数行で概要を送ってください。お役に立てるかどうかをお伝えします。",
      },
    },
    contactTemplate: {
      inquiry: "お問い合わせ",
      greeting: "Yanisさん、こんにちは。",
      interested: "{service}サービスに興味があります。",
      discuss: "以下について相談したいです：",
      closing: "お返事をお待ちしております！",
    },
  },
  errorBoundary: {
    title: "問題が発生しました",
    message:
      "予期しないエラーが発生しました。ページを再読み込みすると解決することがほとんどです。",
    reload: "再読み込み",
  },
} satisfies Translation;
