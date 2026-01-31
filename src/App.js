import './index.css';
import myImg from "./Image/8.jpg";
import Navigation from './Navigation';

function App() {
  return (
    <>
   <Navigation />
      <div className="flex flex-row items-center justify-center m-0 p-3 rounded-xl shadow-lg bg-black w-full gap-10">

        {/* LEFT CARD */}
        <div className="flex flex-col items-center p-5 bg-white rounded-xl shadow-lg gap-4 w-50">
          <img className="w-48 h-48 object-cover shadow-xl rounded-md" src={myImg} alt="" />

          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl font-semibold">Class Warfare</span>
            <span className="font-medium text-sky-500">The Anti-Patterns</span>

            <div className="flex gap-2 text-gray-600 text-sm">
              <span>No. 4</span>
              <span>·</span>
              <span>2025</span>
            </div>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="flex flex-col items-center p-5 bg-white rounded-xl shadow-lg gap-4 w-50">
          <img className="w-48 h-48 object-cover shadow-xl rounded-md" src={myImg} alt="" />

          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl font-semibold">Class Warfare</span>
            <span className="font-medium text-sky-500">The Anti-Patterns</span>

            <div className="flex gap-2 text-gray-600 text-sm">
              <span>No. 4</span>
              <span>·</span>
              <span>2025</span>
            </div>
          </div>
        </div>

         <div className="flex flex-col items-center p-5 bg-white rounded-xl shadow-lg gap-4 w-50">
          <img className="w-48 h-48 object-cover shadow-xl rounded-md" src={myImg} alt="" />

          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl font-semibold">Class Warfare</span>
            <span className="font-medium text-sky-500">The Anti-Patterns</span>

            <div className="flex gap-2 text-gray-600 text-sm">
              <span>No. 4</span>
              <span>·</span>
              <span>2025</span>
            </div>
          </div>
        </div>


 <div className="flex flex-col items-center p-5 bg-white rounded-xl shadow-lg gap-4 w-50">
          <img className="w-48 h-48 object-cover shadow-xl rounded-md" src={myImg} alt="" />

          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl font-semibold">Class Warfare</span>
            <span className="font-medium text-sky-500">The Anti-Patterns</span>

            <div className="flex gap-2 text-gray-600 text-sm">
              <span>No. 4</span>
              <span>·</span>
              <span>2025</span>
            </div>
          </div>
        </div>
      </div>


{/* /////////////////////////////////////////////////////////////////////////////////////////////////// */}


       <div className="flex flex-row items-center justify-center mt-6 p-3 rounded-xl shadow-lg bg-red-900 w-full gap-10 h-50">

        {/* LEFT CARD */}
        <div className="flex flex-col items-center p-5 bg-white rounded-xl shadow-lg gap-4 w-50">
          <img className="w-48 h-48 object-cover shadow-xl rounded-md" src={myImg} alt="" />

          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl font-semibold">Class Warfare</span>
            <span className="font-medium text-sky-500">The Anti-Patterns</span>

            <div className="flex gap-2 text-gray-600 text-sm">
              <span>No. 4</span>
              <span>·</span>
              <span>2025</span>
            </div>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="flex flex-col items-center p-5 bg-white rounded-xl shadow-lg gap-4 w-50">
          <img className="w-48 h-48 object-cover shadow-xl rounded-md" src={myImg} alt="" />

          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl font-semibold">Class Warfare</span>
            <span className="font-medium text-sky-500">The Anti-Patterns</span>

            <div className="flex gap-2 text-gray-600 text-sm">
              <span>No. 4</span>
              <span>·</span>
              <span>2025</span>
            </div>
          </div>
        </div>

         <div className="flex flex-col items-center p-5 bg-white rounded-xl shadow-lg gap-4 w-50">
          <img className="w-48 h-48 object-cover shadow-xl rounded-md" src={myImg} alt="" />

          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl font-semibold">Class Warfare</span>
            <span className="font-medium text-sky-500">The Anti-Patterns</span>

            <div className="flex gap-2 text-gray-600 text-sm">
              <span>No. 4</span>
              <span>·</span>
              <span>2025</span>
            </div>
          </div>
        </div>


 <div className="flex flex-col items-center p-5 bg-white rounded-xl shadow-lg gap-4 w-50">
          <img className="w-48 h-48 object-cover shadow-xl rounded-md" src={myImg} alt="" />

          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl font-semibold">Class Warfare</span>
            <span className="font-medium text-sky-500">The Anti-Patterns</span>

            <div className="flex gap-2 text-gray-600 text-sm">
              <span>No. 4</span>
              <span>·</span>
              <span>2025</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
