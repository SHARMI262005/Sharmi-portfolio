export const PROFILE = {
  name: "Sharmila L",
  role: "Cloud & DevOps Engineer",
  email: "sharmiloganathan26@gmail.com",
  phone: "9080130072",
  linkedin: "https://www.linkedin.com/in/sharmii-l",
  linkedinLabel: "linkedin.com/in/sharmii-l",
  // Optional: set your GitHub profile URL to display it automatically in Contact (e.g. "https://github.com/your-username")
  github: "https://github.com/SHARMI262005",
  githubLabel: "github.com/SHARMI262005",
  // Optional: set a Web3Forms access key or Formspree endpoint URL to submit #contactForm directly without opening a mail app
  formEndpoint: ""
};

export const PROJECTS = [
  {
    cardTitle: "DeployAI Agent",
    cover: "assets/images/covers/01-deployai.jpg",
    cats: ["cloud", "k8s", "ai"],
    t: "DeployAI – Autonomous Cloud Deployment Platform & AI DevOps Agent",
    role: "Cloud & AI DevOps",
    y: "2026",
    c: "#FBE46D",
    pipeline: [
      "Git Repo + Server IP",
      "MCP + Claude AI",
      "Port Collision Check",
      "Docker + Nginx Proxy",
      "Certbot SSL",
      "AWS EC2 Live"
    ],
    s: ["Python", "Streamlit", "Claude AI", "MCP", "AWS EC2", "Nginx", "Certbot", "systemd", "Docker", "Kubernetes", "PostgreSQL", "SSH", "Git"],
    repo: "https://github.com/SHARMI262005/dev-agent",
    live: "",
    d: [
      "Built an AI-driven autonomous deployment platform that takes a Git repository and a server IP and deploys the application behind an Nginx reverse proxy on AWS EC2, complete with live log streaming and a remote terminal over SSH.",
      "Integrated Claude with Model Context Protocol (MCP) tools (SSH execution, Docker operations, port checks) so an agent can inspect outputs, diagnose failed deployments, and apply fixes — with a human approval step for destructive commands.",
      "Implemented pre-flight port-collision detection, automated Nginx configuration (config test, symlink, graceful reload) with Let's Encrypt SSL via Certbot, a .env secrets vault with service reloads, masked credentials in the UI, and one-click rollback to previous Git commits."
    ],
    images: [
      { src: "assets/images/projects/deployai/01-deployai-dashboard.jpg", alt: "DeployAI Dashboard" },
      { src: "assets/images/projects/deployai/02-deployai-new-deployment.jpg", alt: "DeployAI New Deployment" },
      { src: "assets/images/projects/deployai/03-deployai-network-config.jpg", alt: "DeployAI Network Config" },
      { src: "assets/images/projects/deployai/04-deployai-databases.jpg", alt: "DeployAI Databases" },
      { src: "assets/images/projects/deployai/05-deployai-remote-ops.jpg", alt: "DeployAI Remote Ops" }
    ]
  },
  {
    cardTitle: "Netflix DevSecOps",
    cover: "assets/images/covers/02-netflix-devsecops.jpg",
    cats: ["cloud", "k8s"],
    t: "End-to-End DevSecOps Pipeline – Netflix Clone",
    role: "DevSecOps Engineer",
    y: "2026",
    c: "#F7D2D1",
    pipeline: [
      "GitHub Push",
      "Jenkins CI",
      "SonarQube",
      "Trivy Scan",
      "Docker Hub",
      "Argo CD GitOps",
      "AWS EKS",
      "Prometheus + Grafana"
    ],
    s: ["Docker", "Kubernetes", "Jenkins", "Argo CD", "SonarQube", "Trivy", "Prometheus", "Grafana", "AWS EKS"],
    repo: "https://github.com/SHARMI262005/DevSecOps-Project",
    live: "",
    d: [
      "Built a complete End-to-End DevSecOps pipeline for a Netflix clone application. The workflow starts when developers push code to GitHub, triggering a Jenkins CI pipeline that performs application build, SonarQube static code analysis, and Trivy vulnerability scanning to ensure code quality and container security.",
      "After successful validation, Jenkins builds a Docker image and pushes it to Docker Hub. Implemented GitOps deployment using Argo CD, where Kubernetes manifests stored in Git are continuously monitored and automatically synced to the Kubernetes cluster.",
      "Integrated Prometheus and Grafana to monitor infrastructure health, Kubernetes resources, and application performance through real-time dashboards, automating the full software delivery lifecycle with stronger security, scalability, and deployment reliability."
    ],
    images: [
      { src: "assets/images/projects/netflix-devsecops/01-jenkins-pipeline.jpg", alt: "Jenkins Pipeline" },
      { src: "assets/images/projects/netflix-devsecops/02-netflix-clone-app.jpg", alt: "Netflix Clone App" },
      { src: "assets/images/projects/netflix-devsecops/03-sonarqube-analysis.jpg", alt: "SonarQube Analysis" },
      { src: "assets/images/projects/netflix-devsecops/04-grafana-dashboard.jpg", alt: "Grafana Dashboard" },
      { src: "assets/images/projects/netflix-devsecops/05-prometheus-targets.jpg", alt: "Prometheus Targets" },
      { src: "assets/images/projects/netflix-devsecops/06-argo-cd-gitops.jpg", alt: "Argo CD GitOps" },
      { src: "assets/images/projects/netflix-devsecops/07-github-repo.jpg", alt: "GitHub Repo" },
      { src: "assets/images/projects/netflix-devsecops/08-jenkins-console.jpg", alt: "Jenkins Console" }
    ]
  },
  {
    cardTitle: "AWS K8s CI/CD",
    cover: "assets/images/covers/03-aws-eks-cicd.jpg",
    cats: ["cloud", "k8s"],
    t: "End-to-End CI/CD Pipeline on AWS with Kubernetes",
    role: "Cloud & DevOps",
    y: "2026",
    c: "#BFE3F0",
    pipeline: [
      "GitHub Push",
      "Jenkins Build",
      "SonarQube + Trivy",
      "Nexus Artifacts",
      "Docker Registry",
      "AWS EKS Rolling Update",
      "Grafana + Blackbox"
    ],
    s: ["AWS EKS", "Jenkins", "Docker", "Kubernetes", "SonarQube", "Trivy", "Nexus", "Prometheus", "Grafana", "Blackbox Exporter"],
    repo: "",
    live: "",
    d: [
      "Implemented a complete CI/CD pipeline on AWS to automate application deployment using DevOps practices. Pushing code to GitHub triggers a Jenkins pipeline that runs build, SonarQube static code analysis, and Trivy vulnerability scanning for quality and security compliance.",
      "Stored validated build artifacts in Nexus Repository Manager for centralized artifact versioning, containerized the application with Docker, and pushed images to a container registry before deploying to an AWS Kubernetes cluster using rolling update strategies.",
      "Configured Prometheus, Blackbox Exporter, and Grafana dashboards (with alert notifications) for real-time infrastructure, Kubernetes, uptime, and application observability."
    ],
    images: [
      { src: "assets/images/projects/aws-eks-cicd/01-jenkins-ci-cd-console.jpg", alt: "Jenkins CI/CD Console" },
      { src: "assets/images/projects/aws-eks-cicd/02-sonarqube-analysis.jpg", alt: "SonarQube Analysis" },
      { src: "assets/images/projects/aws-eks-cicd/03-aws-security-groups.jpg", alt: "AWS Security Groups" },
      { src: "assets/images/projects/aws-eks-cicd/04-prometheus-targets.jpg", alt: "Prometheus Targets" },
      { src: "assets/images/projects/aws-eks-cicd/05-grafana-blackbox-monitoring.jpg", alt: "Grafana Blackbox Monitoring" },
      { src: "assets/images/projects/aws-eks-cicd/06-grafana-alert-email.jpg", alt: "Grafana Alert Email" },
      { src: "assets/images/projects/aws-eks-cicd/07-grafana-uptime-dashboard.jpg", alt: "Grafana Uptime Dashboard" }
    ]
  },
  {
    cardTitle: "Boutique 11 Services",
    cover: "assets/images/covers/04-boutique-microservices.jpg",
    cats: ["cloud", "k8s"],
    t: "Cloud-Native Boutique App – 11 Microservices on AWS",
    role: "DevOps Engineer",
    y: "2026",
    c: "#F9C79A",
    pipeline: [
      "11 Microservices",
      "Shell Build Script",
      "AWS ECR Push",
      "Jenkins Declarative CI",
      "Kubernetes + Minikube",
      "AWS EC2 Cluster",
      "Helm + Grafana"
    ],
    s: ["AWS EC2", "AWS ECR", "Docker", "Kubernetes", "Minikube", "Jenkins", "Helm", "Terraform", "Prometheus", "Grafana"],
    repo: "https://github.com/SHARMI262005/Boutique_App",
    live: "",
    d: [
      "Deployed a cloud-native e-commerce application (Online Boutique) consisting of 11 microservices written in Go, Python, and Node.js. Handled the complete DevOps lifecycle — from AWS EC2 infrastructure setup to Jenkins CI/CD automation and Prometheus + Grafana observability.",
      "Wrote a shell script to build Docker images for all 11 microservices, provision AWS ECR repositories, and push commit-tagged images. Configured Kubernetes (Minikube) deployments with ECR pull secrets and resolved pod crashes, CPU constraints, disk limits, and Jenkins container networking issues.",
      "Configured a declarative Jenkins pipeline (Checkout → ECR Login → Build & Push → Deploy to K8s → Verify) and monitored cluster CPU, memory, pod status, and container metrics via Helm-deployed Prometheus and Grafana."
    ],
    images: [
      { src: "assets/images/projects/boutique-microservices/01-online-boutique-products.jpg", alt: "Online Boutique - Products" },
      { src: "assets/images/projects/boutique-microservices/02-online-boutique-product-page.jpg", alt: "Online Boutique - Product Page" },
      { src: "assets/images/projects/boutique-microservices/03-online-boutique-order-complete.jpg", alt: "Online Boutique - Order Complete" },
      { src: "assets/images/projects/boutique-microservices/04-docker-build-ecr-push.jpg", alt: "Docker Build & ECR Push" },
      { src: "assets/images/projects/boutique-microservices/05-jenkins-pipeline-build.jpg", alt: "Jenkins Pipeline Build" },
      { src: "assets/images/projects/boutique-microservices/06-aws-cli-setup.jpg", alt: "AWS CLI Setup" },
      { src: "assets/images/projects/boutique-microservices/07-aws-security-groups.jpg", alt: "AWS Security Groups" },
      { src: "assets/images/projects/boutique-microservices/08-grafana-home.jpg", alt: "Grafana Home" },
      { src: "assets/images/projects/boutique-microservices/09-grafana-kubernetes-pods.jpg", alt: "Grafana Kubernetes Pods" },
      { src: "assets/images/projects/boutique-microservices/10-grafana-node-exporter.jpg", alt: "Grafana Node Exporter" }
    ]
  },
  {
    cardTitle: "Bizentrix EKS Suite",
    cover: "assets/images/covers/05-bizentrix-monitoring.jpg",
    cats: ["cloud", "k8s"],
    t: "Production Deployments & Monitoring Suite – Bizentrix",
    role: "Junior DevOps Engineer",
    y: "2026",
    c: "#CFE8C4",
    pipeline: [
      "GitHub Code",
      "Nginx + Gunicorn + Daphne",
      "eksctl + Helm",
      "AWS EKS Fargate + ALB",
      "Node & Process Exporters",
      "PromQL + Grafana + BDMS"
    ],
    s: ["AWS EKS", "Fargate", "ALB", "eksctl", "Helm", "IAM", "Nginx", "Gunicorn", "Daphne", "Prometheus", "Grafana", "GitHub"],
    repo: "https://github.com/SHARMI262005/CRM",
    live: "",
    d: [
      "As a Junior DevOps Engineer and Intern at Bizentrix (5 months across internship and full-time), containerized and deployed production web platforms — including TeamTalk, CRM, School Connect, Hospital Management System (HMS), BrainBoost, CodeCrest, and Bizentrix_LMS — on AWS EKS (Fargate) using Docker, Kubernetes, eksctl, Helm, IAM roles, and Application Load Balancers.",
      "Configured end-to-end production monitoring with Prometheus & Grafana — building custom dashboards (Node Exporter, Process Exporter) and PromQL panel queries to track CPU, memory, disk, and per-application traffic.",
      "Maintained the live BDMS (Bizentrix Deployment Management System) dashboard tracking servers, applications, databases, and build history across environments while shipping continuous fixes via GitHub."
    ],
    images: [
      { src: "assets/images/projects/bizentrix-monitoring/01-aws-eks-cluster-setup-mobaxterm.jpg", alt: "AWS EKS Cluster Setup - MobaXterm" },
      { src: "assets/images/projects/bizentrix-monitoring/02-grafana-node-exporter-dashboard.jpg", alt: "Grafana Node Exporter Dashboard" },
      { src: "assets/images/projects/bizentrix-monitoring/03-grafana-custom-panel-process-exporter.jpg", alt: "Grafana Custom Panel - Process Exporter" },
      { src: "assets/images/projects/bizentrix-monitoring/04-grafana-panel-editing-with-claude-ai.jpg", alt: "Grafana Panel Editing with Claude AI" },
      { src: "assets/images/projects/bizentrix-monitoring/05-github-commit-bug-fix.jpg", alt: "GitHub Commit - Bug Fix" },
      { src: "assets/images/projects/bizentrix-monitoring/06-bdms-deployment-dashboard.jpg", alt: "BDMS Deployment Dashboard" }
    ]
  },
  {
    cardTitle: "AI & TeamTalk",
    cover: "assets/images/covers/06-ai-automation-teamtalk.jpg",
    cats: ["ai"],
    t: "AI Automation Tools & TeamTalk App – Bizentrix",
    role: "Automation & DevOps",
    y: "2026",
    c: "#E3D3F2",
    pipeline: [
      "Tabbly Outbound Caller",
      "Trend Feed Trigger",
      "n8n + AI Captions",
      "Instagram / Threads",
      "Google Sheets Log",
      "Django TeamTalk + Shuffle"
    ],
    s: ["n8n", "AI Automation", "REST APIs", "Django", "PostgreSQL", "Google Sheets API", "Social Media Automation"],
    repo: "",
    live: "",
    d: [
      "Built an outbound AI calling agent (Tabbly) that automatically purchases phone numbers and calls prospective clients to gather requirements, reducing manual outreach effort for the team.",
      "Designed an n8n automation workflow that pulls trending content, generates AI captions, and auto-posts to Instagram/Threads every 2 hours, while logging results to Google Sheets for tracking.",
      "Developed TeamTalk, a real-time internal communication app featuring a team mood meter, live chat, a Live Images media gallery for daily updates, and a Weekly Shuffle wheel that fairly assigns weekly presenters with auto-scheduled dates."
    ],
    images: [
      { src: "assets/images/projects/ai-automation-teamtalk/01-ai-calling-agent-buy-phone-numbers.jpg", alt: "AI Calling Agent - Buy Phone Numbers" },
      { src: "assets/images/projects/ai-automation-teamtalk/02-ai-calling-agent-add-credits.jpg", alt: "AI Calling Agent - Add Credits" },
      { src: "assets/images/projects/ai-automation-teamtalk/03-n8n-workflow-google-sheets-automation.jpg", alt: "n8n Workflow - Google Sheets Automation" },
      { src: "assets/images/projects/ai-automation-teamtalk/04-n8n-workflow-auto-posting-to-instagram-threads.jpg", alt: "n8n Workflow - Auto-Posting to Instagram/Threads" },
      { src: "assets/images/projects/ai-automation-teamtalk/05-teamtalk-dashboard-mood-meter.jpg", alt: "TeamTalk Dashboard - Mood Meter" },
      { src: "assets/images/projects/ai-automation-teamtalk/06-teamtalk-weekly-shuffle-presenter-wheel.jpg", alt: "TeamTalk - Weekly Shuffle Presenter Wheel" },
      { src: "assets/images/projects/ai-automation-teamtalk/07-teamtalk-live-images-gallery.jpg", alt: "TeamTalk - Live Images Gallery" }
    ]
  }
];

export const CERTIFICATIONS = [
  {
    title: "Python with DevOps – Internship",
    issuer: "PySpiders BTM Bengaluru",
    date: "05 Jan 2026 – 05 Jul 2026",
    src: "assets/images/certificates/pyspiders-devops-internship.jpg"
  },
  {
    title: "Cloud Security & Risk Management",
    issuer: "Thiran Digital Academy · ISRDF",
    date: "27 July 2025 · Reg: ISRDF/THIRAN/2025/00126",
    src: "assets/images/certificates/cloud-security-isrdf.jpg"
  },
  {
    title: "Fundamentals of Docker & Kubernetes",
    issuer: "Scaler Masterclass",
    date: "29 December 2025",
    src: "assets/images/certificates/scaler-docker-kubernetes.jpg"
  }
];
