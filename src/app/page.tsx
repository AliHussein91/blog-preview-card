import Image from "next/image";
import articleImage from '../../public/illustration-article.svg'
import author from '../../public/image-avatar.webp'

export default function Home() {
	return (
		<main className="p-5 w-[375px] bg-white border border-(--my-dark) rounded-xl flex flex-col gap-5 shadow-[6px_6px_0px_black] font-medium text-base">
			<Image
				src={articleImage}
				alt="illustration image"
				className="rounded-lg w-full h-auto"
			/>
      <h2 className="bg-(--color-yellow) w-fit rounded-sm px-3 py-1 font-extrabold">Learning</h2>
      <p className="text-(--color-dark)">Published 21 Dec 2023</p>
      <h1 className="text-2xl font-extrabold hover:text-(--color-yellow) cursor-pointer">HTML & CSS foundations</h1>
      <p className="text-(--color-gray)">These languages are the backbone of the website, defining structure, content and presentation.</p>
      <div className="inline-flex items-center gap-3">
        <Image src={author} alt="Author" className="rounded-full w-10 h-auto" />
      <p className="font-extrabold">Greg Hooper</p>
      </div>
		</main>
	);
}
