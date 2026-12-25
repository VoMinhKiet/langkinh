// Model: phần mềm nguồn mở có mặt trong bản phát hành và nội dung giấy phép phải kèm theo.
// Dòng bản quyền chép từ file LICENSE của từng gói. Thêm hoặc bỏ thư viện chạy trong app thì sửa danh sách này.

export interface PhanMem {
  ten: string
  dungDe: string
  banQuyen: readonly string[]
}

export const PHAN_MEM: readonly PhanMem[] = [
  { ten: 'React, React DOM, Scheduler', dungDe: 'dựng giao diện', banQuyen: ['Copyright (c) Meta Platforms, Inc. and affiliates.'] },
  {
    ten: 'React Router (kèm route-pattern, cookie-es)',
    dungDe: 'chuyển trang',
    banQuyen: [
      'Copyright (c) React Training LLC 2015-2019',
      'Copyright (c) Remix Software Inc. 2020-2021',
      'Copyright (c) Shopify Inc. 2022-2023',
      'Copyright (c) 2025 Shopify Inc.',
      'Cookie-es copyright (c) Pooya Parsa',
      'Copyright (c) 2012-2014 Roman Shtylman',
      'Copyright (c) 2015 Douglas Christopher Wilson',
    ],
  },
  {
    ten: 'marked',
    dungDe: 'hiển thị phần lý thuyết',
    banQuyen: ['Copyright (c) 2018+, MarkedJS', 'Copyright (c) 2011-2018, Christopher Jeffrey', 'Markdown: Copyright © 2004, John Gruber (giấy phép BSD bên dưới)'],
  },
  {
    ten: 'Workbox, vite-plugin-pwa',
    dungDe: 'dùng khi mất mạng',
    banQuyen: ['Copyright 2018 Google LLC', 'Copyright (c) 2020-PRESENT Anthony Fu'],
  },
  {
    ten: 'Phông chữ Playwrite Việt Nam',
    dungDe: 'nét viết phấn của giao diện Cổ điển, giấy phép SIL OFL bên dưới',
    banQuyen: ['Copyright 2023 The Playwrite Project Authors'],
  },
]

/** Nguyên văn giấy phép MIT (các gói phần mềm trên đều dùng), giữ tiếng Anh vì bản gốc mới có giá trị. */
export const GIAY_PHEP_MIT: readonly string[] = [
  'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:',
  'The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.',
  'THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.',
]

/** Giấy phép của Markdown, gói marked yêu cầu kèm theo. */
export const GIAY_PHEP_MARKDOWN: readonly string[] = [
  'Copyright © 2004, John Gruber. All rights reserved.',
  'Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:',
  'Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.',
  'Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.',
  'Neither the name "Markdown" nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.',
  'This software is provided by the copyright holders and contributors "as is" and any express or implied warranties, including, but not limited to, the implied warranties of merchantability and fitness for a particular purpose are disclaimed. In no event shall the copyright owner or contributors be liable for any direct, indirect, incidental, special, exemplary, or consequential damages (including, but not limited to, procurement of substitute goods or services; loss of use, data, or profits; or business interruption) however caused and on any theory of liability, whether in contract, strict liability, or tort (including negligence or otherwise) arising in any way out of the use of this software, even if advised of the possibility of such damage.',
]

/** Giấy phép của phông Playwrite Việt Nam (nét phấn của giao diện Cổ điển), phải đi kèm mọi bản phát hành. */
export const GIAY_PHEP_OFL: readonly string[] = [
  'Copyright 2023 The Playwrite Project Authors (https://github.com/TypeTogether/Playwrite)',
  'This Font Software is licensed under the SIL Open Font License, Version 1.1. This license is copied below, and is also available with a FAQ at: http://scripts.sil.org/OFL',
  'SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007',
  'PREAMBLE The goals of the Open Font License (OFL) are to stimulate worldwide development of collaborative font projects, to support the font creation efforts of academic and linguistic communities, and to provide a free and open framework in which fonts may be shared and improved in partnership with others.',
  'The OFL allows the licensed fonts to be used, studied, modified and redistributed freely as long as they are not sold by themselves. The fonts, including any derivative works, can be bundled, embedded, redistributed and/or sold with any software provided that any reserved names are not used by derivative works. The fonts and derivatives, however, cannot be released under any other type of license. The requirement for fonts to remain under this license does not apply to any document created using the fonts or their derivatives.',
  'DEFINITIONS "Font Software" refers to the set of files released by the Copyright Holder(s) under this license and clearly marked as such. This may include source files, build scripts and documentation.',
  '"Reserved Font Name" refers to any names specified as such after the copyright statement(s).',
  '"Original Version" refers to the collection of Font Software components as distributed by the Copyright Holder(s).',
  '"Modified Version" refers to any derivative made by adding to, deleting, or substituting -- in part or in whole -- any of the components of the Original Version, by changing formats or by porting the Font Software to a new environment.',
  '"Author" refers to any designer, engineer, programmer, technical writer or other person who contributed to the Font Software.',
  'PERMISSION & CONDITIONS Permission is hereby granted, free of charge, to any person obtaining a copy of the Font Software, to use, study, copy, merge, embed, modify, redistribute, and sell modified and unmodified copies of the Font Software, subject to the following conditions:',
  '1) Neither the Font Software nor any of its individual components, in Original or Modified Versions, may be sold by itself.',
  '2) Original or Modified Versions of the Font Software may be bundled, redistributed and/or sold with any software, provided that each copy contains the above copyright notice and this license. These can be included either as stand-alone text files, human-readable headers or in the appropriate machine-readable metadata fields within text or binary files as long as those fields can be easily viewed by the user.',
  '3) No Modified Version of the Font Software may use the Reserved Font Name(s) unless explicit written permission is granted by the corresponding Copyright Holder. This restriction only applies to the primary font name as presented to the users.',
  '4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font Software shall not be used to promote, endorse or advertise any Modified Version, except to acknowledge the contribution(s) of the Copyright Holder(s) and the Author(s) or with their explicit written permission.',
  '5) The Font Software, modified or unmodified, in part or in whole, must be distributed entirely under this license, and must not be distributed under any other license. The requirement for fonts to remain under this license does not apply to any document created using the Font Software.',
  'TERMINATION This license becomes null and void if any of the above conditions are not met.',
  'DISCLAIMER THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.',
]
