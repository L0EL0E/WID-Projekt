import { Button } from "@mui/material"
import { useEffect, useRef } from "react"
import embed from "vega-embed"

export const Graph = ({filter, spec, data, name}) => {
    const container = useRef(null)
    const view = useRef(null)
    const latest = useRef(data)
    latest.current = data

    useEffect(() => {
        if (!spec) return;
        let result;
        const startSpec = {
            ...spec,
            datasets: {...spec.datasets, [name]: latest.current ?? [] },
        };
        embed(container.current, startSpec, { actions: false})
        .then((res) => {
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
            view.current.data(name, data).runAsync();
        }
    }, [data, name]);
    
    return(
    <div className="graph" ref={container}>
    </div>
)}