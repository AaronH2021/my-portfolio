import heroImage from "../assets/hero-portfolio.png";

export default function Hero3D() {
  return (
    <div className="w-full h-64 md:h-80 lg:h-96">
      <img
        src={heroImage}
        alt="AI software engineering portfolio illustration"
        className="w-full h-full object-cover rounded-3xl"
      />
    </div>
  );
}
