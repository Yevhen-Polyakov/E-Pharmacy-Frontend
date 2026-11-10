"use client";

import ErrorMessage from "./components/ErrorMessage/ErrorMessage";

type Props = {
    error: Error & {digest? : string}
    reset: ()=> void;
}

export default function Error ({error, reset}:Props){
    return <ErrorMessage title="Something went wrong" error={error} reset={reset}/>
}