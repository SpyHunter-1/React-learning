import { useState } from "react";

const IncrementDecrement = () => {
    const [count, setCount] = useState(0);

    return (
        <section className="counter-app" aria-labelledby="counter-title">
            <h1 id="counter-title">Counter</h1>
            <output className="counter-value" aria-live="polite">Count: {count}</output>
            <div className="counter-actions">
                <button type="button" onClick={() => setCount((current) => current - 1)}>
                    Decrement
                </button>
                <button type="button" className="reset-button" onClick={() => setCount(0)}>
                    Reset
                </button>
                <button type="button" onClick={() => setCount((current) => current + 1)}>
                    Increment
                </button>
            </div>
        </section>
    );
};

export default IncrementDecrement;
