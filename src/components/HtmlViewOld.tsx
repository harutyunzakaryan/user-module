import React, { useState, useEffect, useContext } from 'react';
import PropTypes from 'prop-types';
import parse, { attributesToProps, domToReact } from 'html-react-parser';
import { theme } from '@hkarapetyan/react-component';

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

const HtmlViewOld = ({ html, customStyle = {} }) => {
    const { colors, dark } = useContext(ThemeContext);
    const [ignoredStyles, setIgnoredStyles] = useState(STYL_TO_IGNORE);
    const { token } = theme.useToken();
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
        fontFamily: token.fontFamily,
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

    /* eslint-disable react/prop-types */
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

            if (Element === 'a') {
                props.rel = 'noopener noreferrer';
                props.target = '_blank';
            }

            const newProps = {
                ...props,
                style: {
                    ...(props?.style || {}),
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
    /* eslint-enable react/prop-types */
    return <div style={{ color: colors.html }}>{parse(html, { replace })}</div>;
};

HtmlViewOld.propTypes = {
    html: PropTypes.string.isRequired,
    customStyle: PropTypes.objectOf(PropTypes.oneOfType([PropTypes.string, PropTypes.number])),
};

export default HtmlViewOld;
