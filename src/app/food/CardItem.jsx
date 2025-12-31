"use client"
import { CardContext } from '@/context/CardProvider';
import React, { use } from 'react';

const CardItem = () => {
    const {card} = use(CardContext);
    return (
        <div className='pt-5'>
           {card.length} item added
        </div>
    );
};

export default CardItem;