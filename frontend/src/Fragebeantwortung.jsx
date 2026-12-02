import { Karte } from "./Karte";
import { useEffect, useRef } from "react";
import embed from "vega-embed";

export const Fragebeantwortung = ({spec, data, name}) => {

    const container = useRef(null);
    const view = useRef(null);
    const latest = useRef(data);
    latest.current = data

    useEffect(() => {
        if (!spec) return;
        let result;
        const startSpec = {
            ...spec,
            datasets: {...spec.datasets, [name]: latest.current ?? [] },
        };
        embed(container.current, startSpec, {actions: false})
            .then((res) =>{
                result = res;
                view.current = res.view;
            });
        return () => {
            result?.finalize();
            view.current = null;
        };
    }, [spec, name]);
    
useEffect(() => {
    if (view.current && data) {
        view.current
        .data(name, data)
        .runAsync();
    }
}, [data, name])
    
    return (      
    <div className="fragebeantwortung">
        <div className="unterkapitel" style={{paddingBottom: 0}}>Projektfrage:</div>
        <div className="unterkapitel" style={{paddingTop: 0}}>An welcher Messstelle sind im gesamten Monat Juni 2025 anteilsmässig am meisten Kinder unterwegs?</div>
        <div className="darstellungen">
            
            <div className="karte-container">
                <Karte/>
            </div>
            <div className="graph-projektfrage" ref={container}>
                platzhalter für Graph
            </div>
        </div>
    </div>
    )}