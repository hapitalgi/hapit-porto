import { motion } from 'framer-motion'

const sidePhotos = [
  'Digital Conten.png',
  'Berkunjung ke Kedutaan Jepang.png',
  'LKS Kab Bogor.jpg',
  'Trial Class Telkom University.jpg',
]

export default function LoadingScreen() {
  return (
    <motion.div
      key="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed inset-0 z-[100] bg-transparent flex items-center justify-center overflow-hidden"
    >
      <div className="relative w-full max-w-3xl mx-auto px-6 text-center">
        <div className="relative mx-auto w-[300px] h-[320px] sm:w-[380px] sm:h-[380px] mb-6">
          {sidePhotos.map((file, i) => {
            const positions = [
              '-top-2 left-4 sm:left-0',
              'top-8 -right-1 sm:-right-3',
              'bottom-10 -left-1 sm:-left-5',
              '-bottom-2 right-6 sm:right-0',
            ]
            const rotations = [-8, 7, 6, -7]
            return (
              <motion.div
                key={file}
                initial={{ opacity: 0, scale: 0.7, rotate: rotations[i] }}
                animate={{ opacity: 1, scale: 1, rotate: rotations[i], y: [0, i % 2 === 0 ? -7 : 7, 0] }}
                transition={{
                  opacity: { duration: 0.45, delay: 0.1 + i * 0.08 },
                  scale: { duration: 0.45, delay: 0.1 + i * 0.08 },
                  y: { duration: 3.4 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 },
                }}
                className={`absolute ${positions[i]} w-[78px] h-[78px] sm:w-[96px] sm:h-[96px] rounded-2xl overflow-hidden shadow-[0_14px_30px_rgba(24,33,43,0.16)] z-10`}
              >
                <img
                  src={`/aset/Galeri/${encodeURIComponent(file)}`}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </motion.div>
            )
          })}

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute inset-[16%] rounded-[2rem] overflow-hidden shadow-[0_24px_60px_rgba(24,33,43,0.18)]"
          >
            <motion.img
              src="/aset/Foto-profile.png"
              alt="Muhammad Hafids Alghifahri"
              className="w-full h-full object-cover object-top"
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-[3.2rem] sm:text-[4.2rem] md:text-[5rem] leading-[0.95] text-text"
          style={{ fontFamily: '"Caveat", cursive' }}
        >
          <span className="block">Muhammad Hafids</span>
          <span className="block text-primary">Alghifahri</span>
        </motion.h1>
      </div>
    </motion.div>
  )
}
