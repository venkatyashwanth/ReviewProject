import { useEffect, useRef, useState } from "react";
import { FaChevronCircleDown } from "react-icons/fa";
import "./Accordion.css";
import { } from "react-icons/fa";
const items = [
    {
        id: 1,
        title: "JavaScript Fundamentals",
        content:
            "Strong understanding of variables, closures, promises, async/await, and ES6+ features used in modern frontend development.",
    },
    {
        id: 2,
        title: "React & Component Architecture",
        content:
            "Experience building reusable components, managing state with hooks, and structuring scalable React applications.",
    },
    {
        id: 3,
        title: "State Management",
        content:
            "Hands-on experience with Redux Toolkit for predictable state management, including slices, reducers, and async thunks.",
    },
    {
        id: 4,
        title: "Accessibility & Web Standards",
        content:
            "Focused on building accessible UIs using semantic HTML, ARIA roles, keyboard navigation, and WCAG best practices.",
    },
    {
        id: 5,
        title: "Performance Optimization",
        content:
            "Optimized frontend performance using code-splitting, memoization, lazy loading, and efficient rendering techniques.",
    },
    {
        id: 6,
        title: "Testing & Debugging",
        content:
            "Experience writing unit and integration tests using Jest and React Testing Library, and debugging with browser dev tools.",
    },
];

const AccordionItem = ({ 
    index,
    item, 
    isOpen, 
    onToggle, 
    buttonId, 
    panelId, 
    headerRefs,
    handleKeyDown 
}) => {
    const panelRef = useRef(null);
    useEffect(() => {
        const panel = panelRef.current;
        if (!panel) return;
        if (isOpen) {
            panel.style.height = panel.scrollHeight + "px";
        } else {
            panel.style.height = "0px";
        }

    }, [isOpen])


    return (
        <div>
            <button
                id={buttonId}
                ref={(el) => (headerRefs.current[index] = el)}
                className="accordion-title"
                onClick={onToggle}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onKeyDown={(e) => handleKeyDown(e,index)}
            >
                {item.title}
                <FaChevronCircleDown className={`right ${isOpen ? "rotate" : ""}`} aria-hidden="true" />
            </button>
            <div
                id={panelId}
                ref={panelRef}
                className={`accordion-content`}
                aria-labelledby={buttonId}
                role="region"
            >
                <span style={{ display: "inline-block", padding: "10px" }}>
                    {item.content}
                </span>
            </div>
        </div>
    )
}

export default function Accordion() {
    const [openIndex, setOpenIndex] = useState(0);
    const headerRefs = useRef([]);
    const handleToggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    }
    const handleKeyDown = (e,index) => {
        const total = items.length;
        switch(e.key){
            case "ArrowDown": {
                e.preventDefault();
                const next = (index + 1) % total;
                headerRefs.current[next]?.focus();
                console.log('first')
                break;
            }
            case "ArrowUp":{
                e.preventDefault();
                const prev = (index - 1 + total) % total;
                headerRefs.current[prev]?.focus();
                break;
            }
            case "Home": {
                e.preventDefault();
                headerRefs.current[0]?.focus();
                break;
            }
            case "End":{
                headerRefs.current[total - 1]?.focus();
                break;
            }
            default: 
                break;
        }
    }

    useEffect(() => {
        headerRefs.current[0]?.focus();
    },[])
    return (
        <div>
            <h1>Accordions</h1>
            <div className="accordion">
                {items.map((item, index) => {
                    const isOpen = openIndex === index;
                    const buttonId = `accordion-header-${item.id}`;
                    const panelId = `accordion-panel-${item.id}`;
                    return (
                        <AccordionItem
                            key={item.id}
                            index={index}
                            item={item}
                            isOpen={isOpen}
                            onToggle={() => handleToggle(index)}
                            buttonId={buttonId}
                            panelId={panelId}
                            headerRefs={headerRefs}
                            handleKeyDown={handleKeyDown}
                        />
                    )
                })}
            </div>
        </div>
    )
}