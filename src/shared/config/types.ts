export interface DeployedProject {
  name: string;
  subtitle: string;
  description: string;
  stack: string[];
  demo: string;
  github: string;
  preview?: string;
  features?: string[];
  telegramBot?: string;
}

export interface PetProject {
  name: string;
  description: string;
  github: string;
  images: string[];
}
