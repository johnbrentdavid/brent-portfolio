import { FaLinkedin, FaGithub, FaEnvelope, FaGlobe } from 'react-icons/fa';

export const getIcon = (iconName?: string) => {
    switch (iconName) {
        case 'FaLinkedin':
            return <FaLinkedin />;
        case 'FaGithub':
            return <FaGithub />;
        case 'FaEnvelope':
            return <FaEnvelope />;
        default:
            return <FaGlobe />;
    }
};
