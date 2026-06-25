import logoLight from '../public/lala_dev.png';
import logoDark from '../public/lala_dev.png';

const lightTheme = {
    text: '#1a1a1a',
    background: '#FFFFFF',
    bgColor: '#FFFFFF',
    backgroundImage: 'url("bg-light.jpg")',
    backgroundColorMobile: '#FFFFFF',
    skillsBackground: '#fafafa',
    NavBackground: 'transparent',
    border: '1px solid #f8c93b',
    NavBackgroundScroll: '#fafafa',
    logoImage: logoLight,
  };
  
const darkTheme = {
  background: 'radial-gradient(circle at 8% 12%, rgba(255,199,79,0.06), transparent 6%), radial-gradient(circle at 20% 25%, rgba(255,199,79,0.045), transparent 5%), radial-gradient(circle at 36% 10%, rgba(255,199,79,0.035), transparent 5%), radial-gradient(circle at 52% 30%, rgba(255,199,79,0.03), transparent 4%), radial-gradient(circle at 70% 50%, rgba(255,199,79,0.04), transparent 6%), radial-gradient(circle at 86% 78%, rgba(255,199,79,0.035), transparent 5%), linear-gradient(180deg, #050505 0%, #09090b 50%, #030304 100%)',
  text: '#F4FAFF',
  bgColor: '#050505',
  skillsBackground: 'rgba(255,255,255,0.05)',
  NavBackgroundScroll: '#0f0f10',
  border: '1px solid #FFBC34',
  logoImage: logoDark,
  };
  
  export { lightTheme, darkTheme };
  