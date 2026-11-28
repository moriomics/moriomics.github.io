// カテゴリーの表示名と、掲載作品の順序・説明・リンクを定義する。
window.PORTFOLIO_CATEGORIES = {
  "social-business": {
    "ja": "社会科学・ビジネス分析",
    "en": "Social Science & Business Analytics"
  },
  "life-omics": {
    "ja": "ライフサイエンス・オミクス解析",
    "en": "Life Science & Omics Analytics"
  },
  "data-engineering-bi": {
    "ja": "データ基盤・可視化",
    "en": "Data Engineering & BI"
  },
  "productivity-analytics-apps": {
    "ja": "業務自動化・解析ツール",
    "en": "Productivity & Analytics Apps"
  },
  "other-ml-modeling": {
    "ja": "その他（機械学習・モデリング検証等）",
    "en": "Other: Machine Learning & Modeling"
  }
};

// 代表枠と一覧は同じ作品データを参照する。
window.PORTFOLIO_PROJECTS = [
  {
    "id": "cellular-senescence-transcriptome-analysis",
    "categoryId": "life-omics",
    "subjectDomainId": "life-sciences",
    "kindId": "data-analysis",
    "platformId": "notebook",
    "title": {
      "ja": "細胞老化のトランスクリプトーム解析",
      "en": "Cellular senescence transcriptome analysis"
    },
    "summary": {
      "ja": "ヒト皮膚線維芽細胞の3条件を比較し、老化に伴う発現変化と、処置後に通常の発現水準へ近づく遺伝子を探索しました。",
      "en": "An exploratory comparison of three conditions in human dermal fibroblasts to identify expression changes in senescence and shifts toward normal expression after treatment."
    },
    "visible": true,
    "order": 10,
    "featuredOrder": 1,
    "technologies": [
      "Python",
      "pandas",
      "Fisher’s exact test",
      "BH-FDR"
    ],
    "methodSummary": {
      "ja": "発現倍率と通常の発現水準からの log2 距離で候補を抽出し、プローブ間の整合性を確認しました。GO解析では遺伝子集合に対し Fisher の正確確率検定と BH-FDR 補正を用いています。完全な再現には元データへのアクセスが必要です。",
      "en": "Candidate selection used fold changes and log2 distance from normal expression, with probe consistency checks. GO enrichment used Fisher’s exact test and BH-FDR correction at the gene-set level. Full reproduction requires access to the source data."
    },
    "limitations": {
      "ja": "探索的解析。各条件 n=1、元データは非公開です。遺伝子ごとの有意差や生物学的機能の回復は評価できません。",
      "en": "Exploratory analysis with n=1 per condition and private source data. Gene-level significance and functional recovery cannot be established."
    },
    "links": {
      "github": "https://github.com/moriomics/cellular-senescence-transcriptome-analysis",
      "webApp": null,
      "notebook": "https://github.com/moriomics/cellular-senescence-transcriptome-analysis/blob/main/analysis/senescence_treatment_analysis.ipynb"
    },
    "sources": [
      {
        "url": "https://github.com/moriomics/cellular-senescence-transcriptome-analysis#readme"
      }
    ]
  },
  {
    "id": "geo-age-expression",
    "categoryId": "life-omics",
    "subjectDomainId": "life-sciences",
    "kindId": "analysis-tool",
    "platformId": "notebook",
    "title": {
      "ja": "GEO 年齢と遺伝子発現の探索",
      "en": "GEO age-associated expression"
    },
    "summary": {
      "ja": "公開GEOから指定遺伝子を抽出し、連続年齢との関連と若年・高齢群の差を探索するNotebook。",
      "en": "A reusable notebook for a selected gene, continuous-age associations and younger-versus-older comparisons in GEO."
    },
    "visible": true,
    "order": 20,
    "featuredOrder": 2,
    "technologies": [
      "Python",
      "GEOparse",
      "OLS",
      "Spearman",
      "Welch’s t-test"
    ],
    "methodSummary": {
      "ja": "OLS回帰、Spearman相関、Welchのt検定を用い、結果をCSVとPNGに出力します。試料の選択、年齢情報、発現尺度はデータセットごとに確認が必要です。",
      "en": "Implements OLS regression, Spearman correlation and Welch’s t-test, with CSV and PNG exports. Review sample selection, age metadata and expression scale for each dataset."
    },
    "limitations": {
      "ja": "再利用可能な解析 Notebook。公開版に実データの実行結果は保存されていません。",
      "en": "Reusable analysis notebook. The public version contains no saved real-data outputs."
    },
    "links": {
      "github": "https://github.com/moriomics/geo-age-expression-analysis",
      "webApp": null,
      "notebook": "https://github.com/moriomics/geo-age-expression-analysis/blob/main/geo_age_expression_analysis.ipynb"
    },
    "sources": [
      {
        "url": "https://github.com/moriomics/geo-age-expression-analysis#readme"
      }
    ]
  },
  {
    "id": "geo-disease-expression",
    "categoryId": "life-omics",
    "subjectDomainId": "life-sciences",
    "kindId": "analysis-tool",
    "platformId": "notebook",
    "title": {
      "ja": "GEO 健常群・疾患群の発現比較",
      "en": "GEO normal–disease expression"
    },
    "summary": {
      "ja": "GEOメタデータから群ラベルを推定し、監査CSVと手動補正を通して指定遺伝子の群間差を探索。",
      "en": "Explore selected-gene group differences with heuristic GEO labels, audit CSVs and manual overrides."
    },
    "visible": true,
    "order": 30,
    "featuredOrder": null,
    "technologies": [
      "Python",
      "GEOparse",
      "Welch’s t-test",
      "statsmodels"
    ],
    "methodSummary": {
      "ja": "Welchのt検定、任意の年齢・性別共変量を用いたOLSとHC3標準誤差をコードで確認。群判定はヒューリスティックで、監査・修正が必要です。公開Notebookに保存済み実行出力はありません。診断性能、因果関係、疾患関連の確証として扱いません。",
      "en": "The code includes Welch’s t-test and optional age/sex-adjusted OLS with HC3 standard errors. Group labeling is heuristic and requires audit and correction. No saved execution outputs are present. These methods do not establish diagnostic performance, causality or confirmed disease associations."
    },
    "limitations": {
      "ja": "群ラベルの監査が必要です。公開版に実データの実行結果は保存されていません。",
      "en": "Group labels require review. The public version contains no saved real-data outputs."
    },
    "links": {
      "github": "https://github.com/moriomics/geo-disease-expression-analysis",
      "webApp": null,
      "notebook": "https://github.com/moriomics/geo-disease-expression-analysis/blob/main/geo_normal_disease_analysis.ipynb"
    },
    "sources": [
      {
        "url": "https://github.com/moriomics/geo-disease-expression-analysis#readme"
      }
    ]
  },
  {
    "id": "mol-calculator",
    "categoryId": "life-omics",
    "subjectDomainId": "life-sciences",
    "kindId": "application",
    "platformId": "web",
    "title": {
      "ja": "モル濃度・秤量計算",
      "en": "Molarity calculator"
    },
    "summary": {
      "ja": "PubChemの化合物情報と製品表示値を使い、実験試薬の濃度・必要秤量を計算するWebアプリ。",
      "en": "A laboratory web app for molarity and reagent mass calculations using PubChem or product-label values."
    },
    "visible": true,
    "order": 40,
    "featuredOrder": 3,
    "technologies": [
      "JavaScript",
      "PubChem API",
      "HTML / CSS"
    ],
    "methodSummary": {
      "ja": "READMEにはCASチェックディジット、複数候補の選択、製品表示の分子量の手動入力、純度補正、計算式表示を記載。PubChemの情報と実際の塩・水和物等の製品情報は一致しない場合があります。",
      "en": "The README documents CAS check digits, explicit compound selection, manual molecular weight, purity correction and displayed formulas. PubChem metadata can differ from the actual salt, hydrate or product label."
    },
    "limitations": {
      "ja": "実験支援Webアプリ",
      "en": "Laboratory web application"
    },
    "links": {
      "github": "https://github.com/moriomics/mol-calculator",
      "webApp": "https://moriomics.github.io/mol-calculator/"
    },
    "sources": [
      {
        "url": "https://github.com/moriomics/mol-calculator#readme"
      }
    ]
  },
  {
    "id": "openalex-literature-search",
    "categoryId": "productivity-analytics-apps",
    "subjectDomainId": "cross-disciplinary",
    "kindId": "application",
    "platformId": "web",
    "title": {
      "ja": "OpenAlex 文献探索",
      "en": "OpenAlex literature search"
    },
    "summary": {
      "ja": "引用数・出版年・OA・撤回状態を確認しながら候補論文を探索し、検索条件とともにCSVへ出力。",
      "en": "Explore papers using citations, publication year, OA and retraction status, then export results with search conditions."
    },
    "visible": true,
    "order": 50,
    "featuredOrder": null,
    "technologies": [
      "JavaScript",
      "OpenAlex API",
      "localStorage"
    ],
    "methodSummary": {
      "ja": "複数分野の研究を支援するツールとして分類。ライフサイエンス専用ではありません。READMEの利用手順では利用者のAPIキーが必要で、CSV出力は表示中のページに限られます。",
      "en": "Classified as cross-disciplinary research support, rather than life-science-specific analysis. The README requires a user API key, and CSV export covers only the displayed page."
    },
    "limitations": {
      "ja": "APIキーが必要 ／ 検索支援",
      "en": "API key required / literature discovery"
    },
    "links": {
      "github": "https://github.com/moriomics/openalex-literature-search",
      "webApp": "https://moriomics.github.io/openalex-literature-search/"
    },
    "sources": [
      {
        "url": "https://github.com/moriomics/openalex-literature-search#readme"
      }
    ]
  },
  {
    "id": "local-transcriber",
    "categoryId": "productivity-analytics-apps",
    "subjectDomainId": "cross-disciplinary",
    "kindId": "application",
    "platformId": "desktop",
    "title": {
      "ja": "Local Transcriber",
      "en": "Local Transcriber"
    },
    "summary": {
      "ja": "音声・動画をローカルで文字起こしし、原文と編集文を分けて保持するWindowsアプリ。",
      "en": "A Windows app for local audio/video transcription with separate raw and edited text."
    },
    "visible": true,
    "order": 60,
    "featuredOrder": null,
    "technologies": [
      "Python",
      "PySide6",
      "faster-whisper",
      "FFmpeg"
    ],
    "methodSummary": {
      "ja": "任意の外部AI処理では、確認後のテキストを送信します。対応環境と検証条件は公開資料に記載されています。",
      "en": "Optional external AI processing sends text after confirmation. See the public documentation for supported environments and test conditions."
    },
    "limitations": {
      "ja": "Windows向け ／ 環境構築が必要",
      "en": "Windows / setup required"
    },
    "links": {
      "github": "https://github.com/moriomics/local-transcriber",
      "webApp": null
    },
    "sources": [
      {
        "url": "https://github.com/moriomics/local-transcriber#readme"
      }
    ]
  },
  {
    "id": "trinary-image-app",
    "categoryId": "productivity-analytics-apps",
    "subjectDomainId": "cross-disciplinary",
    "kindId": "application",
    "platformId": "desktop",
    "title": {
      "ja": "グレースケール画像の3値化",
      "en": "Grayscale image trinarization"
    },
    "summary": {
      "ja": "画像を黒・グレー・白に分類。2しきい値Otsu法、形態学的処理、バッチ処理と集計出力に対応。",
      "en": "Classify images into black, gray and white with two-threshold Otsu, morphology, batch processing and summary exports."
    },
    "visible": true,
    "order": 70,
    "featuredOrder": null,
    "technologies": [
      "Python",
      "Tkinter",
      "NumPy",
      "Pillow"
    ],
    "methodSummary": {
      "ja": "しきい値で画像を3値化し、集計をCSV、Excel、ZIPに出力できます。",
      "en": "The app applies thresholds for three-level image segmentation and supports CSV, Excel and ZIP exports."
    },
    "limitations": {
      "ja": "汎用画像処理 ／ デスクトップ",
      "en": "General image processing / desktop"
    },
    "links": {
      "github": "https://github.com/moriomics/trinary-image-app",
      "webApp": null
    },
    "sources": [
      {
        "url": "https://github.com/moriomics/trinary-image-app#readme"
      }
    ]
  },
  {
    "id": "pdf-toolkit",
    "categoryId": "productivity-analytics-apps",
    "subjectDomainId": "cross-disciplinary",
    "kindId": "application",
    "platformId": "web",
    "title": {
      "ja": "PDF Toolkit",
      "en": "PDF Toolkit"
    },
    "summary": {
      "ja": "JPEG→PDF、クロップ、OCR、分割を、共通ナビゲーションと日英UIで利用するツール集。",
      "en": "JPEG-to-PDF, crop, OCR and split tools under shared navigation and Japanese/English UI."
    },
    "visible": true,
    "order": 80,
    "featuredOrder": null,
    "technologies": [
      "JavaScript",
      "PDF.js",
      "pdf-lib",
      "Tesseract.js"
    ],
    "methodSummary": {
      "ja": "4つのPDF操作を個別の画面で提供します。外部CDNからライブラリを読み込むため、ネットワーク接続が必要です。",
      "en": "Four PDF tools are available in separate views. A network connection is required to load libraries from external CDNs."
    },
    "limitations": {
      "ja": "ブラウザで利用",
      "en": "Browser application"
    },
    "links": {
      "github": "https://github.com/moriomics/pdf-toolkit",
      "webApp": "https://moriomics.github.io/pdf-toolkit/"
    },
    "sources": [
      {
        "url": "https://github.com/moriomics/pdf-toolkit#readme"
      }
    ]
  },
  {
    "id": "chatgpt-conversation-exporter",
    "categoryId": "productivity-analytics-apps",
    "subjectDomainId": "cross-disciplinary",
    "kindId": "application",
    "platformId": "extension",
    "title": {
      "ja": "ChatGPT Conversation Exporter",
      "en": "ChatGPT Conversation Exporter"
    },
    "summary": {
      "ja": "会話のHTML保存と、専用タブからのPDF印刷に対応するChrome拡張機能。",
      "en": "A Chrome extension for saving conversations as HTML and printing PDF from a dedicated tab."
    },
    "visible": true,
    "order": 90,
    "featuredOrder": null,
    "technologies": [
      "JavaScript",
      "Manifest V3",
      "MathML"
    ],
    "methodSummary": {
      "ja": "READMEは自動テスト10件を記載していますが、実際のChrome印刷プレビューの検証は別です。完全収集の保証はなく、サイトのUI変更の影響を受けます。ストア配布ではなく手動インストールが必要です。",
      "en": "The README reports ten automated tests, distinct from live Chrome print-preview verification. Completeness is not guaranteed, and site UI changes can affect collection. Manual unpacked installation is required."
    },
    "limitations": {
      "ja": "Chrome拡張 ／ 手動インストール",
      "en": "Chrome extension / manual installation"
    },
    "links": {
      "github": "https://github.com/moriomics/chatgpt-conversation-exporter",
      "webApp": null
    },
    "sources": [
      {
        "url": "https://github.com/moriomics/chatgpt-conversation-exporter#readme"
      }
    ]
  },
  {
    "id": "image-resizer",
    "categoryId": "productivity-analytics-apps",
    "subjectDomainId": "cross-disciplinary",
    "kindId": "application",
    "platformId": "web",
    "title": {
      "ja": "Image Resizer",
      "en": "Image Resizer"
    },
    "summary": {
      "ja": "複数画像のリサイズ、写真プリセット、PNG・JPEGとZIP保存に対応。",
      "en": "Batch image resizing, photo presets and PNG/JPEG/ZIP exports."
    },
    "visible": true,
    "order": 100,
    "featuredOrder": null,
    "technologies": [
      "JavaScript",
      "Browser APIs",
      "HTML / CSS"
    ],
    "methodSummary": {
      "ja": "READMEとサイトの掲載説明を確認。汎用画像変換ツールとして配置し、高度な画像認識や機械学習の実績とは表記しません。",
      "en": "Reviewed against the README and portfolio description. Presented as general image conversion; no machine-learning or advanced image-recognition claim is made."
    },
    "limitations": {
      "ja": "ブラウザで利用",
      "en": "Browser application"
    },
    "links": {
      "github": "https://github.com/moriomics/image-resizer",
      "webApp": "https://moriomics.github.io/image-resizer/"
    },
    "sources": [
      {
        "url": "https://github.com/moriomics/image-resizer#readme"
      }
    ]
  }
];
