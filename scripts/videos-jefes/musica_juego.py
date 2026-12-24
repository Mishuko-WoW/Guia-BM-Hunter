"""Copia canciones del WoW instalado en este PC (solo lee los datos del juego, no los cambia ni descarga nada).
Uso: python musica_juego.py <carpeta de salida> <wow|wowf> <id=nombre> [<id=nombre> …]
Los ids son los FileDataID (buscarlos por nombre en wago.tools/files). «wowf» = Forever, «wow» = Midnight.
"""
import struct, sys, zlib
from pathlib import Path
import numpy as np
JUEGO = Path("C:/World of Warcraft"); DATA = JUEGO/"Data"

class Juego:
    def __init__(self, producto):
        filas = [l.split("|") for l in (JUEGO/".build.info").read_text("utf-8").splitlines() if l]
        cab = [c.split("!")[0] for c in filas[0]]; f = next(dict(zip(cab, l)) for l in filas[1:] if l[-1].strip() == producto)
        k = f["Build Key"]; self.version = f["Version"]
        conf = dict(l.split(" = ", 1) for l in (DATA/f"config/{k[:2]}/{k[2:4]}/{k}").read_text().splitlines() if " = " in l)
        ult = {}
        for i in sorted((DATA/"data").glob("*.idx")): ult[i.name[:2]] = i          # el más nuevo de cada grupo
        self.idx = {}
        for i in ult.values():
            b = i.read_bytes(); n = struct.unpack_from("<I", b, 32)[0]
            for o in range(40, 40+n, 18): self.idx.setdefault(b[o:o+9], (int.from_bytes(b[o+9:o+14], "big"), struct.unpack_from("<I", b, o+14)[0]))
        self.enc = self.ekey(bytes.fromhex(conf["encoding"].split()[1])); self._enc()
        self._raiz(self.ckey(bytes.fromhex(conf["root"].split()[0])))
    def ekey(self, e):
        if e[:9] not in self.idx: raise FileNotFoundError("no está instalado en el disco")
        pos, tam = self.idx[e[:9]]
        with open(DATA/f"data/data.{pos >> 30:03d}", "rb") as f: f.seek(pos & 0x3FFFFFFF); return self.blte(f.read(tam)[30:])
    def blte(self, b):
        assert b[:4] == b"BLTE"; h = struct.unpack_from(">I", b, 4)[0]
        if not h: return self.trozo(b[8:])
        n = int.from_bytes(b[9:12], "big"); p = h; sal = []
        for i in range(n): c = struct.unpack_from(">I", b, 12+24*i)[0]; sal.append(self.trozo(b[p:p+c])); p += c
        return b"".join(sal)
    def trozo(self, c):
        if c[:1] == b"N": return c[1:]
        if c[:1] == b"Z": return zlib.decompress(c[1:])
        if c[:1] == b"F": return self.blte(c[1:])
        raise ValueError("cifrado")
    def _enc(self):
        b = self.enc; assert b[:2] == b"EN"
        pag = struct.unpack_from(">H", b, 5)[0]*1024; n = struct.unpack_from(">I", b, 9)[0]; esp = struct.unpack_from(">I", b, 18)[0]
        self.pag = pag; self.p0 = 22+esp; self.pri = [b[self.p0+32*i:self.p0+32*i+16] for i in range(n)]; self.pd = self.p0+32*n
    def ckey(self, c):
        from bisect import bisect_right
        o = self.pd+self.pag*(bisect_right(self.pri, c)-1); fin = o+self.pag; b = self.enc
        while o < fin and b[o]:
            if b[o+6:o+22] == c: return self.ekey(b[o+22:o+38])
            o += 22+16*b[o]
        raise FileNotFoundError("sin entrada")
    def _raiz(self, r):
        self.raiz = {}; o, v = 0, 0
        if r[:4] == b"TSFM":
            h, v = struct.unpack_from("<II", r, 4)
            if h > 1000: h, v = 12, 0                                        # cabecera antigua, sin tamaño ni versión
            o = h
        while o+12 <= len(r):
            if v >= 2: n, loc, a, b_, c = struct.unpack_from("<IIIIB", r, o); fl = a | b_ | (c << 17); o += 17
            else: n, fl, loc = struct.unpack_from("<III", r, o); o += 12
            ids = np.cumsum(np.frombuffer(r, "<i4", n, o).astype(np.int64)+1)-1; o += 4*n
            for i, f in enumerate(ids.tolist()): self.raiz.setdefault(f, r[o+16*i:o+16*i+16])
            o += 16*n
            if not fl & 0x10000000: o += 8*n
    def archivo(self, fid):
        if fid not in self.raiz: raise FileNotFoundError("no existe en esta versión")
        return self.ckey(self.raiz[fid])

if __name__ == "__main__":
    sal, prod, *lista = sys.argv[1:]; sal = Path(sal); sal.mkdir(parents=True, exist_ok=True); j = Juego(prod); print(prod, j.version, len(j.raiz), "archivos")
    for x in lista:
        fid, nom = x.split("=", 1)
        try: b = j.archivo(int(fid)); (sal/f"{nom}.{'ogg' if b[:4] == b'OggS' else 'mp3'}").write_bytes(b); print("bien", nom, len(b)//1024, "KB")
        except (FileNotFoundError, ValueError) as e: print("NO  ", nom, e)
