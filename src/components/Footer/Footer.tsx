export default function Footer() {
  return (
    <footer className="bg-[rgba(246,244,240,0.9)] backdrop-blur-[10px] border-b border-[rgba(0,0,0,0.05)] py-8 border-t">
      <p className="text-center text-sm text-black">
        &copy; {new Date().getFullYear()} All rights reserved.
      </p>
    </footer>
  );
}
