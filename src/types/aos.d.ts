// AOS ships without declarations. Only describe the options used by Hero.
declare module "aos" {
  interface AOS {
    init(options: {
      once: boolean;
      duration: number;
      offset: number;
      easing: string;
      delay: number;
    }): void;
  }
  const aos: AOS;
  export default aos;
}
