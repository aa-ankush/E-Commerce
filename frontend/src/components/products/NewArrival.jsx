import React, { useEffect } from 'react'
import { FaCircleChevronLeft,FaCircleChevronRight } from 'react-icons/fa6';
import { Link } from 'react-router';

const NewArrival = () => {

    const scrollref = React.useRef(null);
    const [isDragging, setIsDragging] = React.useState(false);
    const [startX, setStartX] = React.useState(0);
    const [scrollLeft, setScrollLeft] = React.useState(0);
       const [canScrollLeft, setCanScrollLeft] = React.useState(false);
    const [canScrollRight, setCanScrollRight] = React.useState(true);
    

    const NewArrivalData = [
        {
            id: 1,
            title: "New Arrival 1",
            price: 29.99,
            images:[
                {
                    url:"https://picsum.photos/200/300?random=1",
                    altText:"New Arrival 1"
                }
            ]
        },
        {
            id: 2,
            title: "New Arrival 2",
            price: 39.99,
            images:[
                {
                    url:"https://picsum.photos/200/300?random=2",
                    altText:"New Arrival 2"
                }
            ]
        },

        {
            id: 3,
            title: "New Arrival 3",
            price: 49.99,
            images:[
                {
                    url:"https://picsum.photos/200/300?random=3",
                    altText:"New Arrival 3"
                }
            ]
        },

        {
            id: 4,
            title: "New Arrival 4",
            price: 59.99,
            images:[
                {
                    url:"https://picsum.photos/200/300?random=4",
                    altText:"New Arrival 4"
                }
            ]
        },

        {
            id: 5,
            title: "New Arrival 5",
            price: 69.99,
            images:[
                {
                    url:"https://picsum.photos/200/300?random=5",
                    altText:"New Arrival 5"
                }
            ]
        },

        {
            id: 6,
            title: "New Arrival 6",
            price: 79.99,
            images:[
                {
                    url:"https://picsum.photos/200/300?random=6",
                    altText:"New Arrival 6"
                }
            ]   
        },

        {
            id: 6,
            title: "New Arrival 6",
            price: 79.99,       
            images:[
                {
                    url:"https://picsum.photos/200/300?random=6",
                    altText:"New Arrival 6"
                }
            ]
        },

        {
            id: 7,
            title: "New Arrival 7",
            price: 89.99,
            images:[
                {
                    url:"https://picsum.photos/200/300?random=7",
                    altText:"New Arrival 7"
                }
            ]
        },

        {
            id: 8,
            title: "New Arrival 8",
            price: 99.99,
            images:[
                {
                    url:"https://picsum.photos/200/300?random=8",
                    altText:"New Arrival 8"
                }
            ]
        }
    ];
const scroll = (direction) => {
    const ScrollAmount = direction === "left" ? -300 : 300;
    scrollref.current.scrollBy({ left: ScrollAmount, behavior: "smooth" });
};

    // update scroll button
   const updateScrollButtons = () => {
        const scrollContainer = scrollref.current;
        if (!scrollContainer) return;

        const scrollLeft = scrollContainer.scrollLeft;
        const scrollWidth = scrollContainer.scrollWidth;
        const clientWidth = scrollContainer.clientWidth;

        setCanScrollRight(scrollLeft + clientWidth < scrollWidth);
    };

    useEffect(() => {
        const scrollContainer = scrollref.current;
        if (scrollContainer) {
            scrollContainer.addEventListener("scroll",updateScrollButtons);
        }
    },[])

  return (
    <section>
      <div className="container mx-auto text-center mb-10 relative">
        <h2 className="text-3xl font-bold mb-4">New Arrivals</h2>
        <p className="text-lg text-gray-600">
          Check out the latest additions to our store!
        </p>

        {/* {scroll button} */}

        <div className="absolute right-0 bottom-[-30px] flex space-x-2">
          <button onClick={() => scroll("left")} 
        //   disabled={!canScrollLeft}
          className={`p-2 rounded border ${canScrollLeft ? "bg-white text-black" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}>
            
            <FaCircleChevronLeft className="h-6 w-6 text-gray-700" />
          </button>

          <button onClick={() => scroll("right")} 
          enabled={canScrollRight}
          className={`p-2 rounded border ${canScrollRight ? "bg-white text-black" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}>
            <FaCircleChevronRight className="h-6 w-6 text-gray-700" />
          </button>
        </div>
      </div>
      {/* scrollable product list */}

      <div ref={scrollref}
       className="container mx-auto overflow-x-auto flex space-x-6 relative"
       >
        {NewArrivalData.map((product) => (
          <div key={product.id} className="min-w-[200px] bg-white shadow-md rounded-lg p-4">
            <img src={product.images[0].url} alt={product.images[0].altText} className="w-full h-48 object-cover mb-4 rounded"/>
            <Link to={`/product/${product.id}`} className="text-lg font-semibold mb-2 block hover:text-gray-600">
              {product.title}
            </Link>
            <p className="text-gray-500">${product.price.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default NewArrival;
