import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { use, useEffect, useRef, useState } from "react";

// getting place data
const fetcher = fetch("/place.json").then((res) => res.json());
const Home = () => {
  const placeData = use(fetcher);
  const [selectedPlace, setSelectedPlace] = useState(placeData[0]);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [swiperInstance, setSwiperInstance] = useState(null);

  // handlePlaceSelect
  const handlePlaceSelect = (placeName) => {
    const place = placeData.find((place) => place.name === placeName);
    setSelectedPlace(place);
  };

  // working for next and prev for navigation carousal
  useEffect(() => {
    if (swiperInstance && prevRef.current && nextRef.current) {
      swiperInstance.params.navigation.prevEl = prevRef.current;
      swiperInstance.params.navigation.nextEl = nextRef.current;
      swiperInstance.navigation.init();
      swiperInstance.navigation.update();
    }
  }, [swiperInstance]);

  return (
    <div className="relative z-10 container2 flex items-center h-screen justify-center">
      <div className="flex flex-col lg:flex-row w-full justify-between gap-10 text-white mt-20">
        {/* left side */}
        <div className="flex flex-col gap-4 lg:gap-6">
          <h1 className="text-3xl lg:text-6xl font-bold">
            {selectedPlace.name}
          </h1>
          <p className="w-full text-sm lg:text-base max-w-[500px]">
            {selectedPlace.description}
          </p>
          <button className="btn btn-secondary w-[150px] lg:w-[180px]">
            Booking..
          </button>
        </div>

        {/* right side carousel */}
        <div className="overflow-hidden w-full max-w-[400px] self-center lg:max-w-[670px]">
          <Swiper
            slidesPerView={3}
            spaceBetween={25}
            modules={[Pagination, Navigation, Mousewheel]}
            mousewheel={{
              forceToAxis: true,
              sensitivity: 1,
              releaseOnEdges: true,
            }}
            onSwiper={setSwiperInstance}
            onSlideChange={(swiper) => {
              const newIndex = swiper.activeIndex;
              setSelectedPlace(placeData[newIndex]);
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
          >
            {placeData.map((place) => (
              <SwiperSlide key={place.name}>
                <div
                  onClick={() => handlePlaceSelect(place.name)}
                  className={`${
                    selectedPlace.name === place.name
                      ? "border-4 border-amber-400"
                      : ""
                  } relative h-[250px] lg:h-[300px] rounded-md overflow-hidden`}
                >
                  <img
                    src={place.image}
                    className="w-full h-full rounded-xl object-cover"
                    alt=""
                  />
                  <div className="absolute bottom-5 z-10 p-3">
                    <h1 className="text-xl font-bold">{place.name}</h1>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* navigation buttons */}
          <div className="flex justify-start gap-6 mt-6">
            <button ref={prevRef} className="btn btn-primary">
              Prev
            </button>
            <button ref={nextRef} className="btn btn-secondary">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
