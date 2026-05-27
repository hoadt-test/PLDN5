"""
Generate test upload fixtures for LuatDN5 QA.
Stdlib-only — no external dependencies.

Output: 15 files covering happy / negative / edge cases.
"""

import os
import sys
import struct
import zipfile
import zlib
import shutil
from pathlib import Path

# Force UTF-8 stdout on Windows for Unicode filenames
sys.stdout.reconfigure(encoding="utf-8")

OUT = Path(__file__).parent

# ---------------------------------------------------------------
# 1. Minimal valid PDF (1 page, "Test upload" text)
# ---------------------------------------------------------------
def make_pdf(path: Path, label: str = "Test Upload File - LuatDN5 QA"):
    content_stream = f"BT /F1 14 Tf 72 720 Td ({label}) Tj ET".encode("latin-1")
    objects = [
        b"<</Type/Catalog/Pages 2 0 R>>",
        b"<</Type/Pages/Count 1/Kids[3 0 R]>>",
        b"<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]"
        b"/Resources<</Font<</F1<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>>>>>"
        b"/Contents 4 0 R>>",
        b"<</Length " + str(len(content_stream)).encode() + b">>stream\n" + content_stream + b"\nendstream",
    ]
    out = b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n"
    offsets = [0]
    for i, obj in enumerate(objects, start=1):
        offsets.append(len(out))
        out += f"{i} 0 obj\n".encode() + obj + b"\nendobj\n"
    xref_pos = len(out)
    out += f"xref\n0 {len(objects)+1}\n".encode()
    out += b"0000000000 65535 f \n"
    for off in offsets[1:]:
        out += f"{off:010d} 00000 n \n".encode()
    out += f"trailer<</Size {len(objects)+1}/Root 1 0 R>>\n".encode()
    out += f"startxref\n{xref_pos}\n%%EOF".encode()
    path.write_bytes(out)


# ---------------------------------------------------------------
# 2. Minimal valid PNG (1x1 transparent pixel)
# ---------------------------------------------------------------
def make_png(path: Path):
    def chunk(tag: bytes, data: bytes) -> bytes:
        crc = zlib.crc32(tag + data)
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", crc)

    sig = b"\x89PNG\r\n\x1a\n"
    ihdr = chunk(b"IHDR", struct.pack(">IIBBBBB", 1, 1, 8, 6, 0, 0, 0))  # 1x1 RGBA
    raw = b"\x00" + b"\xff\xff\xff\xff"  # filter byte + 1 white pixel
    idat = chunk(b"IDAT", zlib.compress(raw))
    iend = chunk(b"IEND", b"")
    path.write_bytes(sig + ihdr + idat + iend)


# ---------------------------------------------------------------
# 3. Minimal valid JPG (1x1 white pixel, baseline JPEG)
# ---------------------------------------------------------------
def make_jpg(path: Path):
    # Hand-crafted minimal baseline JPEG — 1x1 white pixel
    jpg = bytes.fromhex(
        "FFD8FFE000104A46494600010100000100010000"
        "FFDB004300080606070605080707070909080A0C140D0C0B0B0C1912130F141D"
        "1A1F1E1D1A1C1C20242E2720222C231C1C2837292C30313434341F273A3D3833"
        "3C2E333432"
        "FFC0000B080001000101011100"
        "FFC4001F0000010501010101010100000000000000000102030405060708090A0B"
        "FFC400B5100002010303020403050504040000017D01020300041105122131410613516107227114328191A1082342B1C11552D1F02433627282090A161718191A25262728292A3435363738393A434445464748494A535455565758595A636465666768696A737475767778797A838485868788898A92939495969798999AA2A3A4A5A6A7A8A9AAB2B3B4B5B6B7B8B9BAC2C3C4C5C6C7C8C9CAD2D3D4D5D6D7D8D9DAE1E2E3E4E5E6E7E8E9EAF1F2F3F4F5F6F7F8F9FA"
        "FFDA0008010100003F00FB"
        "FFD9"
    )
    path.write_bytes(jpg)


# ---------------------------------------------------------------
# 4. Minimal valid DOCX (Word) — ZIP container with XML parts
# ---------------------------------------------------------------
DOCX_CONTENT_TYPES = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>"""

DOCX_RELS = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>"""

DOCX_DOCUMENT = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:body>
<w:p><w:r><w:t>Test Upload DOCX - LuatDN5 QA Fixture</w:t></w:r></w:p>
</w:body>
</w:document>"""


def make_docx(path: Path):
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("[Content_Types].xml", DOCX_CONTENT_TYPES)
        z.writestr("_rels/.rels", DOCX_RELS)
        z.writestr("word/document.xml", DOCX_DOCUMENT)


# ---------------------------------------------------------------
# 5. Minimal valid XLSX (Excel) — ZIP container with XML parts
# ---------------------------------------------------------------
XLSX_CONTENT_TYPES = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
</Types>"""

XLSX_RELS = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>"""

XLSX_WB_RELS = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
</Relationships>"""

XLSX_WORKBOOK = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheets><sheet name="Sheet1" sheetId="1" r:id="rId1"/></sheets>
</workbook>"""

XLSX_SHEET = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<sheetData>
<row r="1"><c r="A1" t="inlineStr"><is><t>Test Upload XLSX - LuatDN5</t></is></c></row>
</sheetData>
</worksheet>"""


def make_xlsx(path: Path):
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("[Content_Types].xml", XLSX_CONTENT_TYPES)
        z.writestr("_rels/.rels", XLSX_RELS)
        z.writestr("xl/_rels/workbook.xml.rels", XLSX_WB_RELS)
        z.writestr("xl/workbook.xml", XLSX_WORKBOOK)
        z.writestr("xl/worksheets/sheet1.xml", XLSX_SHEET)


# ---------------------------------------------------------------
# 6. Sparse / sized files — use seek+write for fast generation
# ---------------------------------------------------------------
def make_sized_file(path: Path, size_bytes: int, header: bytes = b""):
    """Create a file of exact size. Optional header bytes for type signature."""
    with open(path, "wb") as f:
        if header:
            f.write(header)
        if size_bytes > len(header):
            f.seek(size_bytes - 1)
            f.write(b"\x00")


# ---------------------------------------------------------------
# MAIN — generate all 15 fixtures
# ---------------------------------------------------------------
def main():
    print(f"Generating fixtures in: {OUT}\n")

    # Happy path — valid files (small, real format)
    make_pdf(OUT / "valid_small.pdf", "Valid small PDF - 100KB target")
    make_pdf(OUT / "valid_medium.pdf", "Valid medium PDF - padded to 5MB")
    make_docx(OUT / "valid.docx")
    make_xlsx(OUT / "valid.xlsx")
    make_jpg(OUT / "valid.jpg")
    make_png(OUT / "valid.png")
    print("[OK] valid_small.pdf, valid_medium.pdf, valid.docx, valid.xlsx, valid.jpg, valid.png")

    # Pad valid_medium.pdf to 5MB (server may want larger samples)
    with open(OUT / "valid_medium.pdf", "ab") as f:
        f.write(b"%" + b" " * (5 * 1024 * 1024 - f.tell() - 6) + b"\n%EOF")

    # Boundary — 49MB sát limit 50MB (use PDF header so MIME sniff passes)
    pdf_header = b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n"
    make_sized_file(OUT / "valid_large_49mb.pdf", 49 * 1024 * 1024, pdf_header)
    print("[OK] valid_large_49mb.pdf (49MB)")

    # Negative — 51MB vượt limit
    make_sized_file(OUT / "oversize_51mb.pdf", 51 * 1024 * 1024, pdf_header)
    print("[OK] oversize_51mb.pdf (51MB)")

    # Edge — empty
    (OUT / "empty.pdf").write_bytes(b"")
    print("[OK] empty.pdf (0 byte)")

    # Edge — Unicode filename
    shutil.copy(OUT / "valid_small.pdf", OUT / "tên_có_dấu_tiếng_việt.pdf")
    print("[OK] tên_có_dấu_tiếng_việt.pdf")

    # Edge — space in filename
    shutil.copy(OUT / "valid_small.pdf", OUT / "name with spaces.pdf")
    print("[OK] name with spaces.pdf")

    # Edge — very long filename (200 chars, dưới NTFS limit 255 cho an toàn)
    long_name = "a" * 195 + ".pdf"
    shutil.copy(OUT / "valid_small.pdf", OUT / long_name)
    print(f"[OK] long filename ({len(long_name)} chars)")

    # Negative — disallowed file type (.exe)
    shutil.copy(OUT / "valid_small.pdf", OUT / "malicious.exe")
    print("[OK] malicious.exe")

    # Edge — corrupted PDF (bytes random không phải PDF thật)
    (OUT / "corrupted.pdf").write_bytes(b"%PDF-1.4\n!!!corrupted content not a real pdf!!!\n")
    print("[OK] corrupted.pdf")

    # Edge — no extension
    shutil.copy(OUT / "valid_small.pdf", OUT / "no_extension")
    print("[OK] no_extension")

    # Summary
    print("\n--- Summary ---")
    files = sorted(OUT.glob("*"))
    for f in files:
        if f.name.startswith("_"):
            continue
        size = f.stat().st_size
        if size > 1024 * 1024:
            size_str = f"{size / 1024 / 1024:.1f} MB"
        elif size > 1024:
            size_str = f"{size / 1024:.1f} KB"
        else:
            size_str = f"{size} B"
        print(f"  {f.name:<55} {size_str:>10}")


if __name__ == "__main__":
    main()
