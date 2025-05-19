import React, { useState, useEffect, useContext } from 'react';
import parse, { attributesToProps, domToReact } from 'html-react-parser';

// Sample Context for theme (can replace with your own ThemeContext)
const ThemeContext = React.createContext({
    colors: {
        html: '#000',
        title: '#fff',
    },
    dark: false,
});

const STYL_TO_IGNORE = {
    fontFamily: '',
    backgroundColor: '',
    textAlign: '',
};

const HtmlView = ({ html, customStyle = {} }) => {
    const { colors, dark } = useContext(ThemeContext);
    const [ignoredStyles, setIgnoredStyles] = useState(STYL_TO_IGNORE);

    useEffect(() => {
        if (dark) {
            setIgnoredStyles({
                ...STYL_TO_IGNORE,
                color: colors.title,
            });
        } else {
            setIgnoredStyles(STYL_TO_IGNORE);
        }
    }, [dark, colors]);


    const ignoredTags = ['head', 'script', 'br'];

    const defaultTagStyle = {
        color: colors.html,
        // fontFamily: 'Arial, sans-serif',
        lineHeight: '20px',
        marginVertical: '0px',
        paddingVertical: '0px',
        letterSpacing: '1px',
        fontStyle: 'normal',
        fontSize: '13px',
    };

    const tagsStyles = {

        p: defaultTagStyle,
        span: defaultTagStyle,
        a: { ...defaultTagStyle, color: 'blue' },

    };

    // Custom replace function to modify each DOM node
    const replace = (domNode) => {
        if (ignoredTags.includes(domNode.name)) {
            return <></>;
        }

        if (domNode.type === 'tag') {
            let Element = domNode.name;
            const props = domNode.attribs ? attributesToProps(domNode.attribs) : {};
            const tagStyle = tagsStyles[domNode.name] || {};

            if (/^h[1-6]$/.test(Element)) {
                Element = 'div';
            }

            // Add extra logic for <a> (link tags), e.g., target="_blank"
            if (Element === 'a') {
                props.rel = 'noopener noreferrer';
                props.target = '_blank';
            }

            const newProps = {
                ...props,
                style: {
                    ...props.style,
                    ...ignoredStyles,
                    ...tagStyle,
                    ...customStyle,
                },
            };

            return domNode.children.length === 0 ? (
                <Element {...newProps} />
            ) : (
                <Element {...newProps}>{domToReact(domNode.children, { replace })}</Element>
            );
        }
    };

    return <div style={{ color: colors.html }}>{parse(html, { replace })}</div>;
};

export default HtmlView;
