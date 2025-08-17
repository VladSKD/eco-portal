export default function Education() {
  return (
    <>
      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #e0f7fa, #ffffff);
          color: #212121;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .container {
          max-width: 900px;
          margin: 40px auto;
          padding: 30px 20px;
          background: #ffffffdd;
          border-radius: 16px;
          box-shadow:
            0 4px 6px rgba(0, 0, 0, 0.1),
            0 1px 3px rgba(0, 0, 0, 0.06);
          transition: box-shadow 0.3s ease;
        }
        .container:hover {
          box-shadow:
            0 10px 20px rgba(0, 0, 0, 0.15),
            0 3px 6px rgba(0, 0, 0, 0.1);
        }

        h1 {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: 0.4em;
          text-align: center;
          color: #00796b;
          text-shadow: 1px 1px 3px #004d40;
        }

        h2 {
          font-size: 2rem;
          color: #004d40;
          border-bottom: 3px solid #00796b;
          padding-bottom: 8px;
          margin-top: 2.5rem;
          margin-bottom: 1rem;
          font-weight: 700;
          letter-spacing: 0.04em;
        }

        ul {
          display: flex;
          gap: 15px;
          padding-left: 0;
          margin: 0;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          
          /* Гарний скролбар */
          scrollbar-width: none; /* Firefox - приховуємо за замовчуванням */
          -ms-overflow-style: none;  /* IE 10+ */
        }

        ul::-webkit-scrollbar {
          display: none; /* Chrome, Safari, Opera - приховуємо */
          height: 6px; /* для ховера */
        }
        ul::-webkit-scrollbar-track {
          background: transparent;
          border-radius: 12px;
        }
        ul::-webkit-scrollbar-thumb {
          background: linear-gradient(90deg, #004d40, #00796b);
          border-radius: 10px;
          transition: background-color 0.3s ease;
        }
        ul::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(90deg, #00796b, #004d40);
        }

        ul li {
          flex: 0 0 auto;
          font-size: 1.2rem;
          display: flex;
          align-items: center;
        }

        ul li a {
          color: #00796b;
          text-decoration: none;
          font-weight: 600;
          padding: 8px 15px;
          border-radius: 8px;
          background: #b2dfdb;
          box-shadow: 0 2px 5px rgb(0 0 0 / 0.1);
          transition:
            background-color 0.3s ease,
            box-shadow 0.3s ease,
            transform 0.2s ease;
          white-space: nowrap;
          display: inline-block;
        }
        ul li a:hover,
        ul li a:focus {
          background: #004d40;
          color: #e0f2f1;
          box-shadow: 0 6px 10px rgb(0 0 0 / 0.15);
          transform: translateY(-3px);
          outline: none;
        }

        .videos-wrapper {
          display: flex;
          gap: 15px;
          overflow-x: auto;
          max-width: 700px;
          margin: 0 auto 2rem auto;
          padding-bottom: 10px;
          -webkit-overflow-scrolling: touch;
          
          /* Гарний скролбар */
          scrollbar-width: none; /* Firefox - приховуємо за замовчуванням */
          -ms-overflow-style: none;  /* IE 10+ */
        }

        .videos-wrapper::-webkit-scrollbar {
          display: none; /* Chrome, Safari, Opera - приховуємо */
          height: 6px; /* для ховера */
        }
        .videos-wrapper::-webkit-scrollbar-track {
          background: transparent;
          border-radius: 12px;
        }
        .videos-wrapper::-webkit-scrollbar-thumb {
          background: linear-gradient(90deg, #004d40, #00796b);
          border-radius: 10px;
          transition: background-color 0.3s ease;
        }
        .videos-wrapper::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(90deg, #00796b, #004d40);
        }

        iframe {
          flex: 0 0 auto;
          width: 320px;
          height: 180px;
          border-radius: 16px;
          box-shadow:
            0 6px 15px rgba(0, 0, 0, 0.12);
          transition: box-shadow 0.3s ease;
        }
        iframe:hover {
          box-shadow:
            0 12px 30px rgba(0, 0, 0, 0.25);
        }

        /* При ховері на контейнер показуємо скролбар */
        .container:hover ul,
        .container:hover .videos-wrapper {
          scrollbar-width: thin; /* Firefox */
          -ms-overflow-style: auto; /* IE */
        }

        .container:hover ul::-webkit-scrollbar,
        .container:hover .videos-wrapper::-webkit-scrollbar {
          display: block;
          height: 6px;
        }

        @media (max-width: 720px) {
          h1 {
            font-size: 2.2rem;
          }
          h2 {
            font-size: 1.6rem;
          }

          iframe {
            width: 260px;
            height: 146px;
          }

          ul li a {
            font-size: 1rem;
            padding: 6px 12px;
          }
        }
      `}</style>

      <div className="container">
        <h1>Educational Materials</h1>

        <h2>Books / PDFs</h2>
        <ul>
          <li>
            <a href="./books/Zero_Waste_Home_PDF.pdf" target="_blank" rel="noopener noreferrer">
              Zero Waste Home
            </a>
          </li>
          <li>
            <a href="./books/The_Uninhabitable_Earth.pdf" target="_blank" rel="noopener noreferrer">
              The Uninhabitable Earth
            </a>
          </li>
          <li>
            <a href="/books/This_Changes_Everything.pdf" target="_blank" rel="noopener noreferrer">
              This Changes Everything
            </a>
          </li>
          <li>
            <a href="/books/Elizabeth_Kolbert_-_The_Sixth_Extinction.pdf" target="_blank" rel="noopener noreferrer">
              The Sixth Extinction
            </a>
          </li>
          <li>
            <a href="/books/Best+Hope.pdf" target="_blank" rel="noopener noreferrer">
              Nature's Best Hope
            </a>
          </li>
        </ul>

        <h2>Videos</h2>
          <div className="videos-wrapper">
            <iframe
              src="https://www.youtube.com/embed/UVf2Yw7uFoE"
              title="Global renewables: Pioneering the energy transition | DW Documentary"
              frameBorder="0"
              allowFullScreen
              loading="eager"
              width="560"
              height="315"
            ></iframe>
            <iframe
              src="https://www.youtube.com/embed/Q7LvY6trePw"
              title="Ecology for Beginners | Sleep Learning Lecture"
              frameBorder="0"
              allowFullScreen
              loading="lazy"
              width="560"
              height="315"
            ></iframe>
          <iframe
            src="https://www.youtube.com/embed/6x0iep-aCpc"
            title="YouTube video 3"
            frameBorder="0"
            allowFullScreen
            loading="lazy"
          ></iframe>
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/JXxnEhD-25Q"
            title="Your Video Title"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>

        <h2>Social Media</h2>
        <ul>
          <li>
            <a href="https://t.me/RecycleFarm_Ann" target="_blank" rel="noopener noreferrer">
              Recycle Fam
            </a>
          </li>
          <li>
            <a href="https://t.me/Enviro_Climate" target="_blank" rel="noopener noreferrer">
              Environment & Climate Change
            </a>
          </li>
          <li>
            <a href="https://www.instagram.com/gretathunberg?igsh=MXRodXNqcjdkaHBqOQ==" target="_blank" rel="noopener noreferrer">
              Greta Thunberg
            </a>
          </li>
          <li>
            <a href="https://www.instagram.com/earthorg?igsh=MWR4ZGR5anhpcXY0OQ==" target="_blank" rel="noopener noreferrer">
              earthorg
            </a>
          </li>
          <li>
            <a href="https://www.instagram.com/climate_crisis_movement?igsh=MXM4ZWc1d291cTlkcQ==" target="_blank" rel="noopener noreferrer">
              Climate Crisis Movement
            </a>
          </li>
          <li>
            <a href="https://www.facebook.com/share/g/16EmeXmWod/" target="_blank" rel="noopener noreferrer">
              Forest Ecology Group of British Ecological Society
            </a>
          </li>
          <li>
            <a href="https://www.facebook.com/share/g/1DCqmoNtgj/" target="_blank" rel="noopener noreferrer">
              Environmental and Climate News......
            </a>
          </li>
          
        </ul>
      </div>
    </>
  );
}
