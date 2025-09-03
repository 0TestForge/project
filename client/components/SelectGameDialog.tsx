import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function SelectGameDialog({ children }: { children: React.ReactNode }) {
  const items = [
    {
      id: "mm",
      name: "Murder Mystery",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2Fb2458d5aab5847128a2b754080dc1712%2F155ecd3b276d4626afdb8f1be5054597?format=webp&width=800",
    },
    {
      id: "grow",
      name: "Grow a Garden",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2Fb2458d5aab5847128a2b754080dc1712%2F824f285113f54ff094f70b7dac6cb138?format=webp&width=800",
    },
    {
      id: "blade",
      name: "Blade Ball",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2Fb2458d5aab5847128a2b754080dc1712%2F87d9886f76244cb5ba71707762c2fcd1?format=webp&width=800",
    },
    {
      id: "brainrot",
      name: "Steal a Brainrot",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2Fb2458d5aab5847128a2b754080dc1712%2Fd5e8426a3e46435f9c8be0bc746e8e68?format=webp&width=800",
    },
  ];

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        className="max-w-3xl bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://cdn.builder.io/api/v1/image/assets%2Fb2458d5aab5847128a2b754080dc1712%2F5b610612e3e9472f9efd11219c49f6ae?format=webp&width=1200)",
        }}
      >
        <div className="bg-black/60 p-6">
          <DialogHeader>
            <DialogTitle>Select a Game</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {items.map((it) => (
              <Button
                key={it.id}
                className="group h-28 w-full justify-start rounded-2xl border border-white/10 bg-white/5 p-3 text-left hover:bg-white/10"
                onClick={() => {
                  const e = new CustomEvent("game:selected", { detail: it });
                  window.dispatchEvent(e);
                }}
              >
                <span className="relative inline-flex h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10">
                  <img src={it.image} alt={`${it.name} cover`} className="h-full w-full object-cover" />
                </span>
                <span className="ml-4">
                  <span className="block text-base font-semibold">{it.name}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">Tap to view items</span>
                </span>
              </Button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
