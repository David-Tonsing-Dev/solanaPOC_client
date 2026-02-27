import React, { useState, useEffect, useRef } from "react";

const Check = () => {
  const isMounted = useRef(true);
  const [autoText, setAutoText] = useState("");

  useEffect(() => {
    const text = "The dog jump over the lazy fox!";
    const splitText = text.split("");
    let i = 0;

    const interval = setInterval(() => {
      if (text.length <= i) {
        clearInterval(interval);
      } else {
        setAutoText((prev) => prev + splitText[i]);
        i++;
      }
    }, 200);

    return () => {
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    (async () => {
      if (isMounted.current) {
        await fetch("https://jsonplaceholder.typicode.com/todos/1")
          .then((resp) => resp.json())
          .then((data) => console.log("Data", data));
      }
    })();

    return () => {
      isMounted.current = false;
    };
  }, []);

  return (
    <>
      <h3>Auto Text</h3>
      <p>{autoText}</p>
    </>
  );
};

export default Check;
