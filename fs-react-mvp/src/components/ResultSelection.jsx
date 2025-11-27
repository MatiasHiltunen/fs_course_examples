import faceOne from "../assets/faces/face_1.jpg";
import faceTwo from "../assets/faces/face_2.jpg";
import faceThree from "../assets/faces/face_3.jpg";
import faceFour from "../assets/faces/face_4.jpg";
import faceFive from "../assets/faces/face_5.jpg";

export default function ResultSelection({ onSelection, selected, disabled }) {
  const images = [faceOne, faceTwo, faceThree, faceFour, faceFive];

  return (
    <div className="container">
      {images.map((src, i) => {
        return (
          <img
            key={i}
            className="selection-image"
            style={{ opacity: +selected === i ? 1 : 0.5, width: "3em" }}
            onClick={() => disabled || onSelection(i)}
            src={src}
            alt=""
          />
        );
      })}
    </div>
  );
}
