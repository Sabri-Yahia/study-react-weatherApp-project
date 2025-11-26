import axios from "axios";
import moment from "moment";
import { useEffect, useState } from "react";
import { FaCloud } from "react-icons/fa";
import "moment/dist/locale/ar";

let cancelAxios = null;

export default function App() {
  const [temp, setTemp] = useState({
    number: null,
    min: null,
    max: null,
    desc: "",
    icon: null,
  });
  const [date, setDate] = useState("");

  useEffect(() => {
    setDate(moment().format("MMMM Do YYYY, h:mm:ss a"));
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=24.774265&lon=46.738586&appid=0e6bb73e8e8b29b01508e62856831608",
        {
          cancelToken: new axios.CancelToken((c) => {
            cancelAxios = c;
          }),
        }
      )
      .then((res) => {
        const number = Math.round(res.data.main.temp - 272.15);
        const min = Math.round(res.data.main.temp_min - 272.15);
        const max = Math.round(res.data.main.temp_max - 272.15);
        const desc = res.data.weather[0].description;
        const icon = res.data.weather[0].icon;
        setTemp({
          number,
          min,
          max,
          desc,
          icon: `https://openweathermap.org/img/wn/${icon}@2x.png`,
        });
      })
      .catch((err) => {
        console.log(err);
      });
    return () => {
      cancelAxios();
    };
  }, []);

  return (
    <section className="font-IBM bg-[#0052d0]" dir="rtl">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="h-dvh flex flex-col justify-center items-center">
          <div className="card w-[500px] p-4 bg-blue-900/60 rounded-2xl shadow-lg">
            <div className="flex items-end gap-5">
              <h1 className="text-5xl font-medium">الرياض</h1>
              <p className="text-lg">{date}</p>
            </div>
            <hr className="border text-stone-300 mt-3 mb-3" />
            <div className="flex justify-between items-center">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-5">
                  <h3 className="text-7xl">{temp.number}</h3>
                  <img src={temp.icon} />
                </div>
                <p className="text-stone-200">{temp.desc}</p>
                <div className="flex items-center gap-3 text-sm text-stone-200">
                  <p>الصغري: {temp.min}</p>
                  <p>|</p>
                  <p>الكبري: {temp.max}</p>
                </div>
              </div>
              <div className="text-[200px]">
                <FaCloud />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
