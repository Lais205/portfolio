import "./AllProjects.css";
import ProjectBox from "../../Components/ProjectBox/ProjectBox";
import { Link } from "react-router-dom";
import { useTheme } from "../../ThemeContext";

const AllProjects = () => {

    const { theme } = useTheme();
    const { toggleTheme } = useTheme();

    return(
        <div>
            <section className="container-portfolio">
            <Link to="/">
                <h4 className="back-home"> <span className="arrow-back"> - </span> Voltar ao início</h4>
            </Link>
            <h2>Todos os projetos</h2>
            <div className="all-portfolio">
            <ProjectBox ImgProject={"projeto-afroglow.png"} NameProject={"AfroGlow"} DescriptionProject={"A AfroGlow visa fortalecer a autoestima de crianças com cabelos afro, proporcionando autoestima e um forte sentimento de pertencimento."} SkillsProject1={"Figma"} SkillsProject2={"React/CSS"} SkillsProject3={"Bootstrap"} SkillsProject4={"Java/Spring"} SkillsProject5={"SQL"} SiteProject={"https://lais205.github.io/Pet-shop/"} GithubProject={"https://github.com/Lais205/Pet-shop"} GithubProject2={"https://github.com/AfroGlow/BackendAfroGlow"} FigmaProject={"https://www.figma.com/file/tmMpKY6U0T90iErD8FBUMQ/AfroGlow?type=design&node-id=111%3A3&mode=design&t=f3EANUKr8BZomecZ-1"}/>
            <ProjectBox ImgProject={"projeto-pet-shop.png"} NameProject={"Pet Shop Cães felizes"} DescriptionProject={"Meu primeiro preojeto front-end, um pet shop simples com alguns produtos."} SkillsProject1={"HTML"} SkillsProject2={"CSS"}  SiteProject={"https://lais205.github.io/Pet-shop/"} GithubProject={"https://github.com/Lais205/Pet-shop"}/>
            <ProjectBox ImgProject={"projeto-tcc-aws.png"} NameProject={"TCC AWS"} DescriptionProject={"Um front-end simples apresentando os membros da equipe. Tudo foi hospedado na aws"} SkillsProject1={"HTML"} SkillsProject2={"CSS"} SkillsProject3={"Javascript"} SkillsProject4={"AWS"} SiteProject={"https://tcc-awss-1k13m1i87-lais205.vercel.app/"} GithubProject={"https://github.com/Lais205/tcc_aws"} GithubProject2={null} FigmaProject={null}/>
            <ProjectBox ImgProject={"projeto-nutriacess.png"} NameProject={"NutriAcess"} DescriptionProject={"A Nutriacess é uma plataforma desenvolvida com o objetivo de democratizar o acesso a consultas nutricionais de forma acessível."} SkillsProject1={"Figma"} SkillsProject2={"React"} SkillsProject3={"Typescript"} SkillsProject4={"MySQL"} SkillsProject5={"Node"} SiteProject={"http://nutriacess.com.br/"} GithubProject={"https://github.com/Lilian-Carvalho25/front-nutriacess"} GithubProject2={"https://github.com/NutriAcess/NutriAcess_Back-end"} FigmaProject={"https://www.figma.com/file/FNNHvyBxXBNVziRP1AKOd8/Nutriacess%2Fdesktop?type=design&node-id=0%3A1&mode=design&t=pyNbpWf6XgsbzeO5-1"}/>
            <ProjectBox ImgProject={"projeto-figma-cnn.png"} NameProject={"Protótipo CNN"} DescriptionProject={"Protótipo de uma página de notícias, estava estudando interatividade no figma, por isso o tornei navegável."} SkillsProject1={"Figma"} FigmaProject={"https://www.figma.com/proto/NxnqOdUWy28AsnBlr9HtML/Interfaces-pra-que-te-quero?node-id=25%3A134&scaling=min-zoom&page-id=0%3A1&starting-point-node-id=25%3A134"}/>
            <ProjectBox ImgProject={"projeto-oscars.png"} NameProject={"Oscar"} DescriptionProject={"O objetivo principal desse projeto foi estudar logíca de programação com Java."} SkillsProject1={"Java"} SkillsProject2={"JS"} SiteProject={"null"} GithubProject={"https://github.com/Lais205/Oscar"} GithubProject2={null} FigmaProject={null}/>
            <ProjectBox ImgProject={"fundo-neutro.jpg"} NameProject={"Hotel Js"} DescriptionProject={"Treinando lógica com Javascript."} SkillsProject1={"Javascript"}  SiteProject={"https://github.com/Lais205/Atividade_Hotel"} GithubProject={"https://github.com/Lais205/Atividade_Hotel"} GithubProject2={null} FigmaProject={null}/>
            <ProjectBox ImgProject={"projeto-joguinho.png"} NameProject={"Joguinho Nutriacess"} DescriptionProject={"Este é um jogo simples, desenvolvido para a NutriAcess. Neste jogo, o usuário pode interagir com a Lilian, a avatar do projeto, de uma forma dinâmica."} SkillsProject1={"HTML"} SkillsProject2={"CSS"} SkillsProject3={"JS"} SkillsProject4={null} SkillsProject5={null} SiteProject={"https://joguinho-nutriacess.vercel.app/index.html"} GithubProject={"https://github.com/Lilian-Carvalho25/joguinho-nutriacess"} GithubProject2={null} FigmaProject={null}/>
            <ProjectBox ImgProject={"fundo-neutro.jpg"} NameProject={"Elevador Java"} DescriptionProject={"Atividade feita para treinar orientação de objetos em Java"} SkillsProject1={"Java"} SiteProject={"https://github.com/Lais205/Elevador-"} GithubProject={"https://github.com/Lais205/Elevador-"} GithubProject2={null} FigmaProject={null}/>
            </div>
           
            </section>
            <div className="fixed-icon" onClick={toggleTheme} style={{ background: theme.NavBackground }}><img src="icon-moon-sun.svg" alt="icone de sol e lua" width="30px"></img></div>
        </div>
    )
}

export default AllProjects