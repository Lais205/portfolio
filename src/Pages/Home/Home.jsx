import ProjectBox from "../../Components/ProjectBox/ProjectBox";
import emailjs from 'emailjs-com';
import { useState, useRef, useEffect } from 'react';
import "./Home.css";
import { Link } from "react-router-dom";
import { useTheme } from "../../ThemeContext";
import ScrollRevealComponent from "../../Components/ScrollReveal/ScrollReveal";
import SkillBoxes from "../../Components/SkillBoxes/SkillBoxes";
import BoxTimeline from "../../Components/BoxTimeline/BoxTimeline";
import linkedinImg from '../../../public/icon-person.svg';
import locationImg from '../../../public/icon-map.svg';
import emailImg from '../../../public/icon-aviao.svg';
import githubImg from '../../../public/icon-github-2.svg';

const Home = () => {
    const contactData = [
        {
            id: 1,
            label: 'Linkedin',
            value: 'Lais Carvalho',
            iconPath: linkedinImg,
            link: 'https://www.linkedin.com/in/lais-carvalho-772113268/'
        },
        {
            id: 2,
            label: 'Localização',
            value: 'São Paulo, Brasil',
            iconPath: locationImg,
            link: null
        },
        {
            id: 3,
            label: 'E-mail',
            value: 'lais25carvalho25@gmail.com',
            iconPath: emailImg,
            link: 'mailto:lais25carvalho25@gmail.com'
        },
        {
            id: 4,
            label: 'Github',
            value: 'Lais2055',
            iconPath: githubImg,
            link: 'https://github.com/Lais2055'
        },
    ];
    const ref = useRef();
    const [success, setSuccess] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        emailjs
            .sendForm(
                "service_ubftdwf",
                "template_5uc8aer",
                ref.current,
                "v269QHhYIa7uxQKJF"
            )
            .then(
                (result) => {
                    console.log(result.text);
                    setSuccess(true);
                    ref.current.reset();
                },
                (error) => {
                    console.log(error.text);
                    setSuccess(false);
                }
            );
    };

    const closeModal = () => {
        setSuccess(null);
    };

    // Configurações para tema e menu
    const { theme } = useTheme();
    const [menuOpen, setMenuOpen] = useState(false);
    const { toggleTheme } = useTheme();

    const contactCardStyle = {
        color: theme.text,
        background: theme.text === 'black' ? 'rgba(255,255,255,0.92)' : theme.skillsBackground,
        border: theme.border || '1px solid rgba(255,255,255,0.08)'
    };

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    // Configurações menu
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div>

            <ScrollRevealComponent />
            <header
                className={scrolled ? 'sticky' : ''}
                style={{
                    background: scrolled ? theme.NavBackgroundScroll : theme.NavBackground,
                    color: theme.text
                }}
            >
                <a href="#" className="logo">
                    <img
                        src={theme.logoImage}
                        alt="logo com o nome Lala.dev"
                    />
                </a>
                <ul className={`navbar ${menuOpen ? 'open' : ''}`} style={{ background: theme.NavBackground, color: theme.text }}>
                    <li><a href="#" className="active">Home</a></li>
                    <li><a href="#about-me" style={{ color: theme.text }}>Sobre mim</a></li>
                    <li><a href="#skills" style={{ color: theme.text }}>Skills</a></li>
                    <li><a href="#timeline" style={{ color: theme.text }}>Educação</a></li>
                    <li><a href="#portfolio" style={{ color: theme.text }}>Portfólio</a></li>
                    <li><a href="#container-contact" style={{ color: theme.text }}>Contato</a></li>
                </ul>
                <div className="menu-btn" onClick={toggleMenu}>
                    <div>
                        <img src="bx-menu.svg" id="menu-icon" alt="" className="bx-x"></img>
                    </div>
                </div>
            </header>
            <div className="container-emphasis">
                <section className="home">
                    <div className="home-text">
                        <span style={{ color: theme.text }}>Desenvolvedora de software Jr</span>
                        <h1>Lais Carvalho</h1>
                        <p style={{ color: theme.text }}>Desenvolvedora que vive entre as linhas de códigos, enrolada em cachos de cabelo e representatividade, codando todos os mundos onde existem raízes. Fique à vontade pra conhecer!</p>
                        <div className="main-bnt">
                            <a href="Curriculo_Lais-Carvalho.pdf" className="bnt" download>Baixar CV</a>
                            <a href="#portfolio" className="bnt two">Meus projetos</a>
                        </div>
                    </div>
                    <div className="share">
                        <p style={{ color: theme.text }}>Minhas redes:</p>
                        <div className="social" id="about-me">
                            <a href="https://www.linkedin.com/in/lais-carvalho-772113268/" target="_blank" rel="noreferrer"><img src="icon-linkedin.svg" alt="" width="30px"></img></a>
                            <a href="https://github.com/Lais2055" target="_blank" rel="noreferrer"><img src="icon-github.svg" alt="" width="30px"></img></a>
                        </div>
                    </div>
                </section>
                <div className="home-img">
                    <img src="foto-destaque.png" alt=""></img>
                </div>
            </div>
            <section className="stats-section">

                <div className="stat-item">
                    <h2 className="stat-number gradient-text" style={{ color: theme.text }}>+3</h2>
                    <p className="stat-label" style={{ color: theme.text }}>Anos de experiência</p>
                </div>

                <div className="stat-item">
                    <h2 className="stat-number gradient-text" style={{ color: theme.text }}>3</h2>
                    <p className="stat-label" style={{ color: theme.text }}>Premiações</p>
                </div>

                <div className="stat-item">
                    <h2 className="stat-number gradient-text" style={{ color: theme.text }}>+10</h2>
                    <p className="stat-label" style={{ color: theme.text }}>Tecnologias</p>
                </div>
            </section>
            <section className="container-about-me">
                <img src="sobre-mim-1.png" alt="" className="about-mee"></img>
                <article className="about-me">
                    <h4>Quem sou eu?</h4>
                    <h2>Lais Carvalho, <br></br>dev Full-stack Jr.</h2>
                    <p id="skills">Apaixonada pelo o que a tecnologia junto com as pessoas pode fazer. Sou desenvolvedora web e analista no Santander, trabalho em soluções que impactam o usuário final, entre as princiapis skills criações de páginas para campanhas, construção, manutenção e adaptação de páginas e e-mails. Sou uma fã de front-end e cloud, sempre em contato principalmente Angular e AWS, e back em Java. </p>
                </article>
            </section>
            <section className="spotify-section">
                <h3 className="spotify-title">Música de identidade</h3>
                <div className="spotify-player-wrapper">
                    <iframe style={{ borderRadius: "0" }} src="https://open.spotify.com/embed/track/78I8jaChZbPu72bIGGPMKk?utm_source=generator" width="100%" height="152" frameBorder="0" allowFullScreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
                </div>
            </section>
            <section className="container-skills">
                <h4>Conheça minhas</h4>
                <h2>Hard Skills</h2>
                <div className="skills">
                    <div className="superior-skills">
                        <SkillBoxes ImgSkill={"icon-git.png"} AltSkill={"Ícone do git"} NameSkill={"GIT"} />
                        <SkillBoxes ImgSkill={"icon-html.png"} AltSkill={"Ícone do html"} NameSkill={"HTML"} />
                        <SkillBoxes ImgSkill={"icon-css.png"} AltSkill={"Ícone do css"} NameSkill={"CSS"} />
                        <SkillBoxes ImgSkill={"icon-javascript.png"} AltSkill={"Ícone do javascript"} NameSkill={"Javascript"} />
                        <SkillBoxes ImgSkill={"icon-react.png"} AltSkill={"Ícone do react"} NameSkill={"React"} />
                        <SkillBoxes ImgSkill={"icon-angular.png"} AltSkill={"Ícone do angular"} NameSkill={"Angular"} />
                        <SkillBoxes ImgSkill={"icon-bootstrap.png"} AltSkill={"Ícone do bootstrap"} NameSkill={"Bootstrap"} />
                        <SkillBoxes ImgSkill={"icon-insider.png"} AltSkill={"Ícone da Insider"} NameSkill={"Insider"} />
                    </div>
                    <div className="lower-skills">
                        <SkillBoxes ImgSkill={"icon-python.png"} AltSkill={"Ícone do python"} NameSkill={"Python"} />
                        <SkillBoxes ImgSkill={"icon-java.png"} AltSkill={"Ícone do java"} NameSkill={"Java"} />
                        <SkillBoxes ImgSkill={"icon-sales.png"} AltSkill={"Ícone da salesforce"} NameSkill={"Salesforce"} />
                        <SkillBoxes ImgSkill={"icon-typescript.png"} AltSkill={"Ícone do typescript"} NameSkill={"Typescript"} />
                        <SkillBoxes ImgSkill={"icon-sql.png"} AltSkill={"Ícone do sql"} NameSkill={"SQL"} />
                        <SkillBoxes ImgSkill={"icon-aws.png"} AltSkill={"Ícone do aws"} NameSkill={"AWS"} />
                        <SkillBoxes ImgSkill={"icon-figma.png"} AltSkill={"Ícone do figma"} NameSkill={"Figma"} />
                        <SkillBoxes ImgSkill={"icon-node.png"} AltSkill={"Ícone do nodejs"} NameSkill={"Node.js"} />
                    </div>
                </div>
            </section>
            <section className="timeline" id="timeline">
                <div className="timeline-title">
                    <div className="box-title-timeline">
                        <img src="icon-maletinha.png" alt="ícone de uma maleta de trabalho" />
                        <h4>Experiências</h4>
                    </div>
                </div>

                {/* EXPERIÊNCIAS */}
                <div className="timeline-horizontal experiences">
                    <div className="timeline-line" aria-hidden="true"></div>
                    <div className="timeline-items">
                        <div className="timeline-item top current">
                            <div className="marker" />
                            <BoxTimeline TitleTimeline={"2023 - Presente | Santander"} SubtitleTimeline={"DESENVOLVEDORA DE SOFTWARE JR"} DescriptionTimeline={"Início da jornada como estagiária, atuando com: Java, Angular e AWS."} />
                        </div>

                        <div className="timeline-item bottom">
                            <div className="marker" />
                            <BoxTimeline TitleTimeline={"2023 - 2023 | Djeli"} SubtitleTimeline={"CO-FUNDADORA"} DescriptionTimeline={"Atuei como co-fundadora, nos representando na linha de frente social e de tecnologiada startup, além da identidade visual, e desenvolvimento."} />
                        </div>

                        <div className="timeline-item top">
                            <div className="marker" />
                            <BoxTimeline TitleTimeline={"2023 - 2023 | NutriAcess"} SubtitleTimeline={"Scrum Master, DESENVOLVEDORA E UI/UX"} DescriptionTimeline={"Gerenciei as tarefas do time, usamos metodologias agéis, fui dev front-end e trabalhei na identidade visual."} />
                        </div>
                    </div>
                </div>

                {/* after experiences: education title */}
                <div className="timeline-title" style={{ marginTop: '1.8rem' }}>
                    <div className="box-title-timeline">
                        <img src="icon-certificado.png" alt="ícone de um certificado" />
                        <h4>Destaques educação</h4>
                    </div>
                </div>

                <div className="timeline-horizontal education">
                    <div className="timeline-items">
                        <div className="timeline-item top">
                            <div className="marker" />
                            <BoxTimeline TitleTimeline={"2023 - 2025 | Faculdade IMPACTA"} SubtitleTimeline={"A. E DESENVOLVIMENTO DE SISTEMAS"} DescriptionTimeline={"Gradução que forma profissionais aptos a projetar, analisar, desenvolver e implementar sistemas de informação."} />
                        </div>

                        <div className="timeline-item bottom">
                            <div className="marker" />
                            <BoxTimeline TitleTimeline={"2023 | Senac / Instituto Proa"} SubtitleTimeline={"DESENVOLVEDOR WEB JAVA"} DescriptionTimeline={"Cursos focados em empregabilidade, preparando para o desenvolvimento full-stack com ênfase nos núcleos técnico e comportamental."} />
                        </div>

                        <div className="timeline-item top">
                            <div className="marker" />
                            <BoxTimeline TitleTimeline={"2023 | Escola da nuvem & 2025 | Senac"} SubtitleTimeline={"FUNDAMENTOS EM AWS"} DescriptionTimeline={"Tópicos projetados para fornecer uma compreensão básico dos serviços e conceitos essenciais da AWS."} />
                        </div>
                    </div>
                </div>
            </section>
            <section className="container-portfolio" id="portfolio">
                <h4>Hora de navegar em</h4>
                <h2>Meus projetos</h2>
                <div className="portfolio">
                    <ProjectBox ImgProject={"projeto-nutriacess.png"} NameProject={"NutriAcess"} DescriptionProject={"A Nutriacess é uma plataforma desenvolvida com o objetivo de democratizar o acesso a consultas nutricionais de forma acessível."} SkillsProject1={"Figma"} SkillsProject2={"React"} SkillsProject3={"Typescript"} SkillsProject4={"MySQL"} SkillsProject5={"Node"} SiteProject={"http://nutriacess.com.br/"} GithubProject={"https://github.com/Lilian-Carvalho25/front-nutriacess"} GithubProject2={"https://github.com/NutriAcess/NutriAcess_Back-end"} FigmaProject={"https://www.figma.com/file/FNNHvyBxXBNVziRP1AKOd8/Nutriacess%2Fdesktop?type=design&node-id=0%3A1&mode=design&t=pyNbpWf6XgsbzeO5-1"} />
                    <ProjectBox ImgProject={"projeto-pulo-do-gato.png"} NameProject={"Pulo do gato"} DescriptionProject={"O pulo do gato é comprar on-line pelas lojas parceiras da Esfera! (campanha marketing)"} SkillsProject1={"low code"} SiteProject={"https://www.esfera.com.vc/campanha-pulo-do-gato"} GithubProject={null} GithubProject2={null} FigmaProject={null} />
                    <ProjectBox ImgProject={"projeto-afroglow.png"} NameProject={"AfroGlow"} DescriptionProject={"A AfroGlow visa fortalecer a autoestima de crianças com cabelos afro, proporcionando autoestima e um forte sentimento de pertencimento."} SkillsProject1={"Figma"} SkillsProject2={"React/CSS"} SkillsProject3={"Bootstrap"} SkillsProject4={"Java/Spring"} SkillsProject5={"SQL"} SiteProject={"https://www.afroglow.com.br/"} GithubProject={"https://github.com/AfroGlow/PlataformaAfroGlow?tab=readme-ov-file"} GithubProject2={"https://github.com/AfroGlow/BackendAfroGlow"} FigmaProject={"https://www.figma.com/file/tmMpKY6U0T90iErD8FBUMQ/AfroGlow?type=design&node-id=111%3A3&mode=design&t=f3EANUKr8BZomecZ-1"} />
                </div>
                <article className="all-projects">
                    <Link to="/all-projects"
                        className="bnt-all" style={{ color: theme.text, border: theme.border }}
                        onClick={() => window.scrollTo(0, 0)}
                    >
                        Todos os projetos <img src="arrow-right.svg" alt="" width="10px" ></img></Link>
                </article>
            </section>
            <section className="container-contact" id="container-contact">
                <h4 style={{ marginTop: '1.5rem' }}>Ficou interessado(a)?</h4>
                <h2>Entre em contato</h2>
                <div className="contact-section">
                    <div className="contact-summary">
                        {contactData.map((item) => (
                            item.link ? (
                                <a
                                    key={item.id}
                                    href={item.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="contact-summary-card contact-summary-card-link"
                                    style={contactCardStyle}
                                >
                                    <div className="icon-wrapper">
                                        <img src={item.iconPath} alt={item.label} className="contact-icon" />
                                    </div>
                                    <div className="info-wrapper">
                                        <h3 style={{ color: theme.text }}>{item.label}</h3>
                                        <span className="contact-value">{item.value}</span>
                                    </div>
                                </a>
                            ) : (
                                <div key={item.id} className="contact-summary-card" style={contactCardStyle}>
                                    <div className="icon-wrapper">
                                        <img src={item.iconPath} alt={item.label} className="contact-icon" />
                                    </div>
                                    <div className="info-wrapper">
                                        <h3 style={{ color: theme.text }}>{item.label}</h3>
                                        <p>{item.value}</p>
                                    </div>
                                </div>
                            )
                        ))}
                    </div>
                    <form ref={ref} onSubmit={handleSubmit} className="forms-contact">
                        <input type="text" placeholder="Nome" name="name" style={{ background: theme.skillsBackground, color: theme.text, '--input-bg': theme.skillsBackground }} />
                        <input type="email" placeholder="Email" name="email" style={{ background: theme.skillsBackground, color: theme.text, '--input-bg': theme.skillsBackground }} />
                        <textarea placeholder="Mensagem" name="message" rows={7} style={{ background: theme.skillsBackground, color: theme.text, '--input-bg': theme.skillsBackground }} />
                        <button type="submit">ENVIAR</button>
                    </form>
                </div>
            </section>
            <div className="fixed-icon" onClick={toggleTheme} style={{ background: theme.NavBackground }}><img src="icon-moon-sun.svg" alt="icone de sol e lua" width="30px"></img></div>
            
            {success && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-icon">✓</div>
                        <h3>Mensagem enviada!</h3>
                        <p>Sua mensagem foi enviada com sucesso. Entrarei em contato em breve.</p>
                        <button onClick={closeModal} className="modal-close-btn">Fechar</button>
                    </div>
                </div>
            )}
            
            <footer className="footer">
                <p>© Copyright. Todos os direitos reservados.</p>
            </footer>

        </div>
    )
}

export default Home