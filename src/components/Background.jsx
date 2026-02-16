import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const Background = () => {
    const particlesInit = useCallback(async (engine) => {
        await loadFull(engine);
    }, []);

    return (
        <Particles
            id="tsparticles"
            init={particlesInit}
            options={{
                fullScreen: { enable: true, zIndex: -1 },
                background: { color: { value: "transparent" } },
                fpsLimit: 120,
                interactivity: {
                    events: {
                        onHover: {
                            enable: true,
                            mode: ["grab", "bubble"]
                        },
                        resize: true,
                    },
                    modes: {
                        grab: {
                            distance: 180,
                            links: { opacity: 0.35 }
                        },
                        bubble: {
                            distance: 200,
                            size: 6,
                            duration: 0.3,
                            opacity: 0.4,
                            color: "#818cf8"
                        }
                    },
                },
                particles: {
                    color: {
                        value: ["#6366f1", "#a78bfa", "#f472b6"]
                    },
                    links: {
                        color: "#6366f1",
                        distance: 160,
                        enable: true,
                        opacity: 0.15,
                        width: 1,
                        triangles: {
                            enable: true,
                            opacity: 0.02
                        }
                    },
                    move: {
                        direction: "none",
                        enable: true,
                        outModes: { default: "out" },
                        random: true,
                        speed: 0.6,
                        straight: false,
                        attract: {
                            enable: false,
                            rotateX: 600,
                            rotateY: 1200
                        }
                    },
                    number: {
                        density: { enable: true, area: 1000 },
                        value: 100,
                    },
                    opacity: {
                        value: { min: 0.1, max: 0.3 },
                        animation: {
                            enable: true,
                            speed: 1,
                            minimumValue: 0.1
                        }
                    },
                    shape: { type: "circle" },
                    size: {
                        value: { min: 1, max: 2.5 },
                        animation: {
                            enable: true,
                            speed: 2,
                            minimumValue: 1
                        }
                    },
                },
                detectRetina: true,
            }}
        />
    );
};

export default Background;
