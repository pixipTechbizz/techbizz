'use client';

import { useEffect, useState } from 'react';

const GALLERY_ROWS: string[][] = [
  ['/assets/img/images1.jpeg', '/assets/img/images2.jpeg', '/assets/img/tredance.jpeg'],
  ['/assets/img/image18.jpeg', '/assets/img/image 191.jpeg', '/assets/img/image201.jpeg'],
  ['/assets/img/images4.jpeg', '/assets/img/images5.jpeg', '/assets/img/images6.jpeg'],
  ['/assets/img/pune airport.jpg', '/assets/img/janam tv.jpg', '/assets/img/image 8.jpg'],
  ['/assets/img/outdor12.jpeg', '/assets/img/image 9.jpg', '/assets/img/republic new.jpeg'],
  ['/assets/img/outdoor.jpg', '/assets/img/outdoor01.jpg', '/assets/img/outdoor.jpeg'],
  ['/assets/img/nmcc park 2.jpg', '/assets/img/outdoor7.jpeg', '/assets/img/nmcc park 3.jpg'],
  ['/assets/img/outdoor03.jpg', '/assets/img/image13.jpg', '/assets/img/curvefinal1.jpg'],
  ['/assets/img/image14.jpg', '/assets/img/razote.jpg', '/assets/img/timesnow.jpg'],
  ['/assets/img/image15.jpeg', '/assets/img/image16.jpg', '/assets/img/image17.jpg'],
  ['/assets/img/dtu.jpg', '/assets/img/delhi airport.jpg', '/assets/img/hathras.jpeg'],
  ['/assets/img/skecher.jpeg', '/assets/img/image00019.jpg', '/assets/img/hospital.jpg'],
];

export function ImageGalleryGrid() {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setRevealed(true), 500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      {GALLERY_ROWS.map((row, rowIdx) => (
        <section className="gallery container text-center" key={`row-${rowIdx}`}>
          <div className="row">
            {row.map((src, colIdx) => (
              <div className="col-md-4 col-sm-6 mb-4" key={src}>
                <div className={`gallery-item${revealed ? ' show-overlay' : ''}`}>
                  <div className="gallery-overlay" />
                  <img
                    src={src}
                    alt={`LED Display Installation ${rowIdx * 3 + colIdx + 1}`}
                    className="img-fluid gallery-img"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
