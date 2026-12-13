/**
 * Central profile / site content.
 * Edit this file to update your personal information, about page,
 * skills, experience, certifications and social links.
 */

export const profile = {
  name: "RAM Laboratories",
  title:
    "RAM Laboratories - IT Engineering, System Administration & Security Notes",
  author: "Ram Malladi",
  role: "IT Engineer & Systems Administrator",
  tagline:
    "I design, build and operate reliable infrastructure - Proxmox VE, TrueNAS, Linux, Windows, networking and cloud administration.",
  location: "Andhra Pradesh, India",
  phone: "+91 6302253030",
  email: "hello@ram-labs.net",
  authorInitials: "RM",
  // One paragraph, or separate paragraphs with a blank line inside backticks.
  bio: "I'm an IT Engineer and Systems Administrator with 2 years of hands-on experience building, managing, and maintaining IT infrastructure for small and medium-sized businesses. \n\n  My experience includes virtualization using Proxmox VE and VMware, storage management with TrueNAS and ZFS, and network infrastructure management using Linux (RHEL and CentOS), Windows Server, Active Directory, OPNsense, managed switches, and routers. \n\n  On the cloud and administration side, I manage Google Workspace, Microsoft Azure, Microsoft 365, and Microsoft Entra ID, using PowerShell and Bash to automate tasks and simplify day-to-day administrations. \n\n ",
  social: {
    email: "hello@ram-labs.net",
    github: "https://github.com/ram-mj",
    linkedin: "https://www.linkedin.com/in/janakiram-wlp8s0/",
    youtube: "https://www.youtube.com/@ram-laboratories",
    website: "https://ram-labs.net",
  },
};

export const skills = [
  {
    category: "Systems & Virtualization",
    items: ["Proxmox VE", "VMware vSphere", "Hyper-V", "Linux (Debian/RHEL)", "Windows Server", "LXC", "Docker"],
  },
  {
    category: "Networking",
    items: ["VLANs", "OPNsense", "pfSense", "DNS", "DHCP", "WireGuard VPN", "Cisco switching", "TCP/IP"],
  },
  {
    category: "Storage & Backup",
    items: ["TrueNAS SCALE", "ZFS", "SMB/NFS/iSCSI", "Proxmox Backup Server", "Veeam", "RAID", "Off-site replication"],
  },
  {
    category: "Cloud Administration",
    items: ["Microsoft Azure", "Microsoft 365", "Entra ID", "AWS", "Azure Virtual Network", "Exchange Online"],
  },
  {
    category: "Identity & Security",
    items: ["Active Directory", "Group Policy", "Keycloak", "OIDC/SAML", "TLS/PKI", "Server hardening", "Least privilege"],
  },
  {
    category: "Automation & Monitoring",
    items: ["PowerShell", "Bash", "Prometheus", "Grafana", "Zabbix", "Uptime Kuma"],
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Freelance IT Consultant & Systems Administrator",
    company: "Self-employed",
    period: "2025 - Present",
    description:
      "Designing, deploying and supporting Linux and Windows infrastructure for small businesses, and studios.",
    highlights: [
      "Migrated +6 environments to Proxmox VE with documented networking, access control and tested restore procedures.",
      "Built TrueNAS SCALE storage platforms using ZFS mirrors, purpose-built datasets, snapshots and off-site replication.",
      "Segmented flat networks into VLANs with OPNsense firewalls, WireGuard VPN access and a maintained IP address plan.",
    ],
  },
];

export interface Certification {
  title: string;
  issuer: string;
  description: string;
  image: string;
  file: string;
  imageWidth?: number;
  imageHeight?: number;
  linkLabel?: string;
}

export const certifications: Certification[] = [

  {
    title: "NSE 2 Certified in Cybersecurity",
    issuer: "Fortinet",
    description:
      "Core features of next-generation firewalls and cybersecurity fundamentals.",
    image: "/certs/cert-nse2-cybersecurity.webp",
    file: "https://www.credly.com/badges/a0d88d94-4e42-47a8-9e42-c5c197660c87/public_url",
    imageWidth: 200,
    imageHeight: 200,
    linkLabel: "View Certificate",
  },
  {
    title: "System Administration and IT Infrastructure Services",
    issuer: "Google",
    description:
      "System administration, infrastructure services and IT support fundamentals.",
    image: "/certs/cert-sysadmin-it-infra.webp",
    file: "/certs/cert-sysadmin-it-infra.pdf",
  },
  {
    title: "Network Defense Essentials",
    issuer: "EC-Council",
    description:
      "Proficiency in network security controls, protocols and best practices.",
    image: "/certs/cert-nde.webp",
    file: "/certs/cert-nde.pdf",
  },
  {
    title: "Enterprise and Infrastructure Security",
    issuer: "New York University (NYU Tandon)",
    description:
      "Enterprise and infrastructure security across networks, systems and cloud platforms.",
    image: "/certs/cert-enterprise-infra-sec.webp",
    file: "/certs/cert-enterprise-infra-sec.pdf",
  },
];
