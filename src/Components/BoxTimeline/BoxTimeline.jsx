import ScrollRevealComponent from "../ScrollReveal/ScrollReveal";
import "./BoxTimeline.css";
import { useTheme } from "../../ThemeContext";

// eslint-disable-next-line react/prop-types
const BoxTimeline = ({TitleTimeline, SubtitleTimeline, DescriptionTimeline}) => {

    const { theme } = useTheme();

    return(
        <div className="box-timeline" style={{ 
            background: theme.text === '#1a1a1a' ? 'rgba(0, 0, 0, 0.03)' : theme.NavBackground, 
            color: theme.text,  
            border: theme.border 
        }}>
                <ScrollRevealComponent />
                <h4>{TitleTimeline}</h4>
                <h3>{SubtitleTimeline}</h3>
                <p>{DescriptionTimeline}</p>
        </div>
    );
};

export default BoxTimeline;

