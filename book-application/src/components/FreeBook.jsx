import React from "react";
import { Link } from 'react-router-dom';
import List from '../DB/List.json';
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const FreeBook = () => {
    const filterData = List.filter((item) => item.category === 'free');
    console.log(filterData);

    const settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 4,
        initialSlide: 0,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };

    return (
        <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 py-10">
            <div className="mb-6">
                <h4 className="text-2xl font-bold">Free Books</h4>
                <span className="text-gray-600">Discover our collection of free books available for everyone.</span>
            </div>

            <div className="slider-container">
                {filterData.length > 0 ? (
                    <Slider {...settings}>
                        {filterData.map((book) => (
                            <div key={book.id} className="px-2">
                                <Link to={`/book/${book.id}`} className="block">
                                    <div className="card bg-base-100 shadow-xl border hover:shadow-2xl transition-shadow cursor-pointer">
                                        <figure>
                                            <img
                                                src={book.image}
                                                alt={book.name}
                                                className="h-48 w-full object-cover"
                                            />
                                        </figure>
                                        <div className="card-body p-4">
                                            <h3 className="card-title text-lg font-semibold">{book.name}</h3>
                                            <p className="text-sm text-gray-600">{book.title}</p>
                                            <div className="card-actions justify-end mt-2">
                                                <span className="badge badge-primary hover:bg-cyan-800 cursor-pointer">{book.category}</span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </Slider>
                ) : (
                    <p>No free books available.</p>
                )}
            </div>
        </div>
    );
};

export default FreeBook;

