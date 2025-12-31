import React from 'react';

const tutorials = async ({params}) => {
    const {slug} = await params;
    const [technology, topic, page_no, subject] = slug || [];
    console.log(slug)
    return (
        <div>
            <h2>this is tutorial page</h2>
            <p>Technology: {technology}</p>
            <p>Topic: {topic}</p>
            <p>Page: {page_no}</p>
            <p>Subject: {subject}</p>
        </div>
    );
};

export default tutorials;